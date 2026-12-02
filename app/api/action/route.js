import bcrypt from 'bcryptjs';
import { sql } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { can, canManage, below, LEVELS, FUNCS } from '@/lib/perms';
import { computeSlip } from '@/lib/payroll';
import { APPS, staffFeed, pushStaff, profileOf, assignStaffNos } from '@/lib/links';
import { KINDS, MIT_RE, withNextStaffNo, withKind, staffForAccount } from '@/lib/staffno';
import { dd } from '@/lib/fmt';

export const dynamic = 'force-dynamic';

class Err extends Error { constructor(key, extra) { super(key); this.key = key; this.extra = extra; } }
const str = (v, max = 200) => String(v ?? '').trim().slice(0, max);
const opt = (v, max) => str(v, max) || null;
const r2 = x => Math.round(x * 100) / 100;
const date = v => { const s = str(v, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || isNaN(Date.parse(s))) throw new Err('t_baddate'); return s; };
const optDate = v => (str(v) ? date(v) : null);
const money = v => { const x = Number(v ?? 0); if (!Number.isFinite(x) || x < 0 || x > 1e8) throw new Err('t_badnum'); return r2(x); };
const hours = v => { const x = Number(v || 0); if (!Number.isFinite(x) || x < 0 || x > 24) throw new Err('t_badnum'); return r2(x); };
const time = v => { const s = str(v, 5); if (!s) return null; if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) throw new Err('t_badtime'); return s; };
const month = v => { const s = str(v, 7); if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(s)) throw new Err('t_baddate'); return s; };
const need = (me, p) => { if (!can(me, p)) throw new Err('t_denied'); };
const audit = (who, action, detail) => sql`INSERT INTO audit (who, action, detail) VALUES (${who}, ${action}, ${detail ?? null})`;
const DEPTS = ['SALES', 'PRODUCTION', 'ACCOUNT', 'ADMINISTRATION', 'HR', 'LOGISTIC', 'MANAGEMENT', 'BUSINESS DEVELOPMENT', 'R&D', 'AFTER SALES'];
const LTYPES = ['AL', 'SL', 'HL', 'ML', 'PL', 'UL', 'CL', 'RL'];
const ATT = ['present', 'late', 'absent', 'half', 'leave', 'off', 'ph'];
const monthEnd = m => { const [y, mo] = m.split('-').map(Number); return `${m}-${String(new Date(y, mo, 0).getDate()).padStart(2, '0')}`; };
async function notLocked(m) {
  const r = (await sql`SELECT status FROM payroll_runs WHERE month = ${m}`)[0];
  if (r?.status === 'locked') throw new Err('payroll_locked');
}
async function work() { return (await sql`SELECT value FROM settings WHERE key = 'work'`)[0]?.value || {}; }

// ---------- payroll helpers ----------
const SNAP = s => ({ no: s.staff_no, name: s.name, dept: s.dept, pos: s.position, ic: s.ic_no, bank: s.bank_name, acc: s.bank_acc,
  epf: s.epf_no, socso: s.socso_no, tax: s.tax_no, join: dd(s.join_date), nat: s.nationality, marital: s.marital, children: s.children });

async function slipFor(s, m, items, W) {
  const start = m + '-01', end = monthEnd(m), year = m.slice(0, 4);
  const [ot, ul, ytd] = await Promise.all([
    sql`SELECT coalesce(sum(ot_normal), 0) AS n, coalesce(sum(ot_rest), 0) AS r, coalesce(sum(ot_ph), 0) AS p FROM attendance
        WHERE staff_id = ${s.id} AND adate BETWEEN ${start}::date AND ${end}::date`,
    sql`SELECT from_date, to_date, days FROM leaves WHERE staff_id = ${s.id} AND type = 'UL' AND status = 'approved'
        AND from_date <= ${end}::date AND to_date >= ${start}::date`,
    sql`SELECT coalesce(sum(p.gross - p.bonus), 0) AS gross, coalesce(sum(p.epf_ee), 0) AS epf, coalesce(sum(p.pcb), 0) AS pcb
        FROM payslips p JOIN payroll_runs r ON r.id = p.run_id
        WHERE p.staff_id = ${s.id} AND r.status = 'locked' AND r.month < ${m} AND r.month >= ${year + '-01'}`,
  ]);
  let unpaid = 0;
  for (const l of ul) {
    const f = dd(l.from_date), t = dd(l.to_date);
    const total = (Date.parse(t) - Date.parse(f)) / 864e5 + 1;
    const inF = f > start ? f : start, inT = t < end ? t : end;
    const inside = (Date.parse(inT) - Date.parse(inF)) / 864e5 + 1;
    unpaid += Number(l.days) * inside / total;
  }
  unpaid = Math.round(unpaid * 2) / 2;
  const it = items || {};
  const c = computeSlip({
    s, month: m, work: W,
    ot: { normal: Number(ot[0].n), rest: Number(ot[0].r), ph: Number(ot[0].p) },
    unpaidDays: it.unpaidDays != null ? Number(it.unpaidDays) : unpaid,
    items: it,
    ytd: { gross: Number(ytd[0].gross), epf: Number(ytd[0].epf), pcb: Number(ytd[0].pcb) },
  });
  c.inputs.unpaidFromLeave = unpaid;
  return c;
}
const slipVals = (runId, s, c, note) => [runId, s.id, JSON.stringify(SNAP(s)), c.basic, c.allowance, c.ot_pay, c.bonus, c.other_add, c.unpaid_days, c.unpaid_ded, c.other_ded,
  c.gross, c.epf_ee, c.epf_er, c.socso_ee, c.socso_er, c.eis_ee, c.eis_er, c.pcb, c.net, JSON.stringify(c.inputs), note ?? null];
const UPSERT = `INSERT INTO payslips (run_id, staff_id, snap, basic, allowance, ot_pay, bonus, other_add, unpaid_days, unpaid_ded, other_ded,
    gross, epf_ee, epf_er, socso_ee, socso_er, eis_ee, eis_er, pcb, net, inputs, note)
  VALUES ($1,$2,$3::jsonb,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21::jsonb,$22)
  ON CONFLICT (run_id, staff_id) DO UPDATE SET snap = EXCLUDED.snap, basic = EXCLUDED.basic, allowance = EXCLUDED.allowance, ot_pay = EXCLUDED.ot_pay,
    bonus = EXCLUDED.bonus, other_add = EXCLUDED.other_add, unpaid_days = EXCLUDED.unpaid_days, unpaid_ded = EXCLUDED.unpaid_ded, other_ded = EXCLUDED.other_ded,
    gross = EXCLUDED.gross, epf_ee = EXCLUDED.epf_ee, epf_er = EXCLUDED.epf_er, socso_ee = EXCLUDED.socso_ee, socso_er = EXCLUDED.socso_er,
    eis_ee = EXCLUDED.eis_ee, eis_er = EXCLUDED.eis_er, pcb = EXCLUDED.pcb, net = EXCLUDED.net, inputs = EXCLUDED.inputs, note = EXCLUDED.note`;

// manual items kept on a slip between regenerations
function itemsOf(b) {
  const o = {};
  if (b.allowance !== '' && b.allowance != null) o.allowance = money(b.allowance);
  if (b.unpaidDays !== '' && b.unpaidDays != null) { const x = Number(b.unpaidDays); if (!Number.isFinite(x) || x < 0 || x > 31) throw new Err('t_badnum'); o.unpaidDays = x; }
  o.bonus = money(b.bonus); o.otherAdd = money(b.otherAdd); o.otherDed = money(b.otherDed);
  o.addLabel = str(b.addLabel, 60); o.dedLabel = str(b.dedLabel, 60);
  return o;
}

// HOD reports to nobody; anyone else reports to an active HOD (Master Admin picks one, a HOD is the one themselves)
async function reportsTo(me, level, want) {
  if (level === 'HOD') return null;
  if (me.role === 'HOD') return me.username;
  const to = opt(want, 40);
  if (!to) return null;
  const h = (await sql`SELECT role, active FROM users WHERE username = ${to}`)[0];
  if (!h || h.role !== 'HOD' || !h.active) throw new Err('t_reportsto');
  return to;
}
// Every HR user is a registered staff member: the Staff ID must exist in HR, not be resigned, and not have another HR login
async function staffNoFor(v, userId) {
  const sid = str(v, 20).toUpperCase();
  if (!sid) throw new Err('t_sidneed');
  const s = (await sql`SELECT status FROM staff WHERE staff_no = ${sid}`)[0];
  if (!s) throw new Err('t_sidunknown');
  if (s.status === 'resigned') throw new Err('t_sidresigned');
  const u = (await sql`SELECT username FROM users WHERE staff_no = ${sid} AND id IS DISTINCT FROM ${userId}`)[0];
  if (u) throw new Err('t_sidused');
  return sid;
}
// functions switched on for a user below HOD; null = the level's defaults
function funcsOf(level, list) {
  if (level === 'HOD' || !Array.isArray(list)) return null;
  return [...new Set(list.map(String))].filter(f => FUNCS.includes(f));
}

const A = {
  // ----- staff -----
  async staffSave(me, b) {
    need(me, 'staff');
    // name = full name (as on IC / passport); nickname = what every other MOVE system prints on quotations, invoices and reports
    const name = str(b.name, 120); if (!name) throw new Err('t_missing');
    const nickname = str(b.nick, 40); if (!nickname) throw new Err('t_nick');
    const dept = str(b.dept, 40).toUpperCase(); if (!DEPTS.includes(dept)) throw new Err('t_missing');
    const pick = (v, list, d) => (list.includes(v) ? v : d);
    const f = {
      name, nickname, dept, position: opt(b.pos, 80), reports_to: opt(b.to, 20),
      ic_no: opt(b.ic, 30), dob: optDate(b.dob), gender: pick(b.gender, ['M', 'F'], null),
      nationality: pick(b.nat, ['MY', 'PR', 'FW'], 'MY'), marital: pick(b.marital, ['single', 'married_nw', 'married_w'], 'single'),
      children: Math.min(20, Math.max(0, parseInt(b.children) || 0)),
      phone: opt(b.phone, 40), email: opt(b.email, 120), address: opt(b.address, 300), emergency: opt(b.emergency, 200),
      emp_type: b.kind === 'F' ? 'freelance' : pick(b.type, ['perm', 'contract', 'part', 'intern', 'freelance'], 'perm'), status: pick(b.status, ['probation', 'active', 'resigned'], 'probation'),
      join_date: optDate(b.join), confirm_date: optDate(b.confirm), end_date: optDate(b.end),
      epf_no: opt(b.epf, 30), socso_no: opt(b.socso, 30), tax_no: opt(b.tax, 30), notes: opt(b.notes, 1000),
      al_days: b.al === '' || b.al == null ? null : Math.min(60, Math.max(0, parseInt(b.al) || 0)),
    };
    if (f.status === 'resigned' && !f.end_date) throw new Err('t_enddate');
    const payF = can(me, 'pay_edit') ? { basic: money(b.basic), allowance: money(b.allowance), bank_name: opt(b.bank, 60), bank_acc: opt(b.acc, 40) } : null;
    if (b.id) {
      const s = (await sql`SELECT * FROM staff WHERE id = ${Number(b.id)}`)[0];
      if (!s) throw new Err('t_stale');
      const v = { ...f, ...(payF || {}) };
      await sql`UPDATE staff SET name = ${v.name}, nickname = ${v.nickname}, dept = ${v.dept}, position = ${v.position}, reports_to = ${v.reports_to}, ic_no = ${v.ic_no}, dob = ${v.dob},
        gender = ${v.gender}, nationality = ${v.nationality}, marital = ${v.marital}, children = ${v.children}, phone = ${v.phone}, email = ${v.email},
        address = ${v.address}, emergency = ${v.emergency}, emp_type = ${v.emp_type}, status = ${v.status}, join_date = ${v.join_date},
        confirm_date = ${v.confirm_date}, end_date = ${v.end_date}, epf_no = ${v.epf_no}, socso_no = ${v.socso_no}, tax_no = ${v.tax_no},
        notes = ${v.notes}, al_days = ${v.al_days},
        basic = ${payF ? v.basic : s.basic}, allowance = ${payF ? v.allowance : s.allowance}, bank_name = ${payF ? v.bank_name : s.bank_name},
        bank_acc = ${payF ? v.bank_acc : s.bank_acc}, updated_at = now() WHERE id = ${s.id}`;
      const ch = [];
      let newNo = withKind(s.staff_no, b.kind);
      if (newNo === null) {
        // moving into or out of freelance: a new number from the other series (the old one is kept in the audit trail)
        newNo = (await withNextStaffNo(b.kind, async no => (await sql`UPDATE staff SET staff_no = ${no} WHERE id = ${s.id} RETURNING id`)[0]?.id)).no;
      }
      if (newNo !== s.staff_no) {
        await sql`UPDATE staff SET staff_no = ${newNo} WHERE id = ${s.id}`;
        await sql`UPDATE staff SET reports_to = ${newNo} WHERE reports_to = ${s.staff_no}`;
        await sql`UPDATE users SET staff_no = ${newNo} WHERE staff_no = ${s.staff_no}`;
        ch.push(`${s.staff_no} → ${newNo}`);
      }
      if (payF && (Number(s.basic) !== v.basic || Number(s.allowance) !== v.allowance)) ch.push(`salary ${s.basic}+${s.allowance} → ${v.basic}+${v.allowance}`);
      if (s.status !== v.status) ch.push(`${s.status} → ${v.status}`);
      if ((s.nickname || '') !== v.nickname) ch.push(`nickname ${s.nickname || '—'} → ${v.nickname}`);
      await audit(me.username, 'Edited staff', `${s.staff_no} · ${v.name}${ch.length ? ' · ' + ch.join(' · ') : ''}`);
      // HR is the source: send the updated details to this person's accounts in the other MOVE apps
      const pushed = await pushStaff(sql, (await sql`SELECT * FROM staff WHERE id = ${s.id}`)[0]);
      return { ok: true, id: s.id, pushed };
    }
    let no = str(b.no, 20).toUpperCase();
    if (no && !/^[A-Z0-9][A-Z0-9-]{1,19}$/.test(no)) throw new Err('t_nofmt');
    const v = { ...f, basic: payF?.basic ?? 0, allowance: payF?.allowance ?? 0, bank_name: payF?.bank_name ?? null, bank_acc: payF?.bank_acc ?? null };
    const ins = async no => (await sql`INSERT INTO staff (staff_no, name, nickname, dept, position, reports_to, ic_no, dob, gender, nationality, marital, children, phone, email, address, emergency,
        emp_type, status, join_date, confirm_date, end_date, epf_no, socso_no, tax_no, notes, al_days, basic, allowance, bank_name, bank_acc, created_by)
      VALUES (${no}, ${v.name}, ${v.nickname}, ${v.dept}, ${v.position}, ${v.reports_to}, ${v.ic_no}, ${v.dob}, ${v.gender}, ${v.nationality}, ${v.marital}, ${v.children},
        ${v.phone}, ${v.email}, ${v.address}, ${v.emergency}, ${v.emp_type}, ${v.status}, ${v.join_date}, ${v.confirm_date}, ${v.end_date},
        ${v.epf_no}, ${v.socso_no}, ${v.tax_no}, ${v.notes}, ${v.al_days}, ${v.basic}, ${v.allowance}, ${v.bank_name}, ${v.bank_acc}, ${me.username})
      ON CONFLICT (staff_no) DO NOTHING RETURNING id`)[0]?.id;
    let id;
    if (no) {
      id = await ins(no);
      if (!id) throw new Err('t_noexists');
    } else {
      // next company-wide number, e.g. MIT-B0006
      ({ id, no } = await withNextStaffNo(KINDS.includes(b.kind) ? b.kind : 'B', ins));
    }
    await audit(me.username, 'Added staff', `${no} · ${v.name} · ${v.dept}`);
    return { ok: true, id };
  },

  // Pull staff accounts from the other MOVE apps and link each to the person registered here (by the staff no. the app holds).
  // People are registered in HR first, so an account HR cannot match is only reported, never added.
  // Name, job title, phone and email come from the app the person was first synced from; HR's own fields are left alone.
  // "Sync to other MOVE apps" on one person: push their HR details to every account they have
  async staffPush(me, b) {
    need(me, 'staff');
    const s = (await sql`SELECT * FROM staff WHERE id = ${Number(b.id)}`)[0];
    if (!s) throw new Err('t_stale');
    const pushed = await pushStaff(sql, s);
    await audit(me.username, 'Sent staff details to other apps', `${s.staff_no} · ${pushed.map(p => `${p.app}: ${p.ok ? 'ok' : p.error}`).join(' · ') || 'no accounts'}`);
    return { ok: true, pushed };
  },
  async staffSync(me) {
    need(me, 'sync');
    const out = [];
    for (const app of APPS.filter(a => a.sync !== false)) {
      let feed;
      try { feed = await staffFeed(app); } catch (e) { out.push({ app: app.key, error: String(e.message || e) }); continue; }
      let upd = 0;
      const assign = [], unreg = [];
      for (const p of feed.staff || []) {
        const user = str(p.username, 60); if (!user) continue;
        const name = str(p.name, 120) || user, pos = opt(p.position, 80), phone = opt(p.phone, 40), email = opt(p.email, 120);
        const on = p.active !== false, join = p.joinDate && /^\d{4}-\d{2}-\d{2}/.test(p.joinDate) ? String(p.joinDate).slice(0, 10) : null;
        const sid = str(p.staffId, 20).toUpperCase() || null;
        const s = await staffForAccount(app, { username: user, staffId: sid, active: on });
        if (!s) { unreg.push(`${name} (${user})`); continue; }
        // HR keeps the full name and nickname; the other apps only fill in job title, phone and email HR does not have yet
        await sql`UPDATE staff SET position = COALESCE(position, ${pos}), phone = COALESCE(phone, ${phone}), email = COALESCE(email, ${email}),
          ext_active = ${on}, join_date = COALESCE(join_date, ${join}::date), synced_at = now(), updated_at = now()
          WHERE id = ${s.id}`;
        upd++;
        if (app.assign && MIT_RE.test(s.staff_no)) assign.push({ username: user, ...profileOf((await sql`SELECT * FROM staff WHERE id = ${s.id}`)[0]) });
      }
      let sent = 0, assignErr = null;
      if (assign.length) {
        try { sent = (await assignStaffNos(app, assign)).updated ?? assign.length; } catch (e) { assignErr = String(e.message || e); }
      }
      out.push({ app: app.key, add: 0, upd, unreg, sent, ...(assignErr ? { assignErr } : {}) });
    }
    // the Management App is not pulled, but its linked accounts get the HR details too
    const mApp = APPS.find(a => a.key === 'management');
    const mAcc = await sql`SELECT a.username, s.* FROM staff_accounts a JOIN staff s ON s.id = a.staff_id WHERE a.app = 'management'`;
    if (mApp && mAcc.length) {
      try {
        const r = await assignStaffNos({ ...mApp, url: mApp.url, assignPath: '/api/hr-staff' }, mAcc.map(x => ({ username: x.username, ...profileOf(x) })));
        out.push({ app: 'management', add: 0, upd: mAcc.length, unreg: [], sent: r.updated ?? mAcc.length });
      } catch (e) { out.push({ app: 'management', add: 0, upd: 0, unreg: [], sent: 0, assignErr: String(e.message || e) }); }
    }
    await audit(me.username, 'Synced staff', out.map(o => o.error ? `${o.app}: ${o.error}` : `${o.app}: ${o.upd} linked${o.unreg.length ? ` · not registered in HR: ${o.unreg.join(', ')}` : ''}${o.sent ? ` · ${o.sent} numbers sent` : ''}${o.assignErr ? ` · numbers not sent (${o.assignErr})` : ''}`).join(' · '));
    return { ok: true, result: out };
  },

  // ----- leave -----
  async leaveSave(me, b) {
    need(me, 'leave');
    const sid = Number(b.sid), type = str(b.type, 2);
    if (!LTYPES.includes(type)) throw new Err('t_missing');
    const from = date(b.from), to = date(b.to);
    if (to < from) throw new Err('t_dates');
    const days = Number(b.days);
    if (!Number.isFinite(days) || days <= 0 || days * 2 !== Math.round(days * 2) || days > (Date.parse(to) - Date.parse(from)) / 864e5 + 1) throw new Err('t_days');
    const s = (await sql`SELECT id, staff_no, name FROM staff WHERE id = ${sid}`)[0];
    if (!s) throw new Err('t_missing');
    const clash = await sql`SELECT 1 FROM leaves WHERE staff_id = ${sid} AND status IN ('pending', 'approved') AND from_date <= ${to}::date AND to_date >= ${from}::date
      AND NOT (days < 1 AND ${days} < 1 AND from_date = to_date)`;
    if (clash[0]) throw new Err('t_overlap');
    const direct = can(me, 'leave_ok') && b.direct !== false;
    await sql`INSERT INTO leaves (staff_id, type, from_date, to_date, days, reason, status, created_by, decided_by, decided_at)
      VALUES (${sid}, ${type}, ${from}, ${to}, ${days}, ${opt(b.reason, 300)}, ${direct ? 'approved' : 'pending'}, ${me.username},
              ${direct ? me.username : null}, ${direct ? new Date() : null})`;
    await audit(me.username, direct ? 'Recorded leave (approved)' : 'Recorded leave (pending)', `${s.staff_no} · ${type} · ${from}→${to} · ${days}d`);
    return { ok: true };
  },
  async leaveDecide(me, b) {
    need(me, 'leave_ok');
    const st = b.ok ? 'approved' : 'rejected';
    const r = await sql`UPDATE leaves SET status = ${st}, decided_by = ${me.username}, decided_at = now() WHERE id = ${Number(b.id)} AND status = 'pending' RETURNING staff_id, type, from_date, days`;
    if (!r[0]) throw new Err('t_stale');
    await audit(me.username, b.ok ? 'Approved leave' : 'Rejected leave', `#${b.id} · ${r[0].type} · ${dd(r[0].from_date)} · ${r[0].days}d`);
    return { ok: true };
  },
  async leaveCancel(me, b) {
    need(me, 'leave');
    const l = (await sql`SELECT * FROM leaves WHERE id = ${Number(b.id)}`)[0];
    if (!l || !['pending', 'approved'].includes(l.status)) throw new Err('t_stale');
    if (l.status === 'approved' && !can(me, 'leave_ok')) throw new Err('t_denied');
    if (l.status === 'pending' && l.created_by !== me.username && !can(me, 'leave_ok')) throw new Err('t_denied');
    if (l.type === 'UL') await notLocked(dd(l.from_date).slice(0, 7));
    await sql`UPDATE leaves SET status = 'cancelled', decided_by = ${me.username}, decided_at = now() WHERE id = ${l.id}`;
    await audit(me.username, 'Cancelled leave', `#${l.id} · ${l.type} · ${dd(l.from_date)}`);
    return { ok: true };
  },

  // ----- attendance -----
  async attSave(me, b) {
    need(me, 'att');
    const rows = Array.isArray(b.rows) ? b.rows.slice(0, 3000) : [];
    if (!rows.length) throw new Err('t_missing');
    const months = new Set();
    const clean = rows.map(r => {
      const d = date(r.date); months.add(d.slice(0, 7));
      const st = ATT.includes(r.status) ? r.status : null;
      if (!st) throw new Err('t_missing');
      return { sid: Number(r.sid), d, i: time(r.in), o: time(r.out), st, n: hours(r.otN), rr: hours(r.otR), p: hours(r.otP), note: opt(r.note, 200) };
    });
    for (const m of months) await notLocked(m);
    await sql.query(`INSERT INTO attendance (staff_id, adate, time_in, time_out, status, ot_normal, ot_rest, ot_ph, note, updated_by, updated_at)
      SELECT x.s, x.d, x.i, x.o, x.st, x.n, x.r, x.p, x.note, $10, now()
      FROM unnest($1::int[], $2::date[], $3::time[], $4::time[], $5::text[], $6::numeric[], $7::numeric[], $8::numeric[], $9::text[]) x(s, d, i, o, st, n, r, p, note)
      WHERE EXISTS (SELECT 1 FROM staff WHERE id = x.s)
      ON CONFLICT (staff_id, adate) DO UPDATE SET time_in = EXCLUDED.time_in, time_out = EXCLUDED.time_out, status = EXCLUDED.status,
        ot_normal = EXCLUDED.ot_normal, ot_rest = EXCLUDED.ot_rest, ot_ph = EXCLUDED.ot_ph, note = EXCLUDED.note, updated_by = EXCLUDED.updated_by, updated_at = now()`,
      [clean.map(r => r.sid), clean.map(r => r.d), clean.map(r => r.i), clean.map(r => r.o), clean.map(r => r.st),
       clean.map(r => r.n), clean.map(r => r.rr), clean.map(r => r.p), clean.map(r => r.note), me.username]);
    await audit(me.username, b.imported ? 'Imported attendance' : 'Saved attendance', `${clean.length} rows · ${[...months].join(', ')}`);
    return { ok: true, n: clean.length };
  },

  // ----- payroll -----
  async payRun(me, b) {
    need(me, 'pay');
    const m = month(b.month), start = m + '-01', end = monthEnd(m);
    await notLocked(m);
    const W = await work();
    const run = (await sql`INSERT INTO payroll_runs (month, created_by) VALUES (${m}, ${me.username})
      ON CONFLICT (month) DO UPDATE SET month = EXCLUDED.month RETURNING id, status`)[0];
    if (run.status === 'locked') throw new Err('payroll_locked');
    const staff = await sql`SELECT * FROM staff WHERE (join_date IS NULL OR join_date <= ${end}::date)
      AND (end_date IS NULL OR end_date >= ${start}::date) AND (status <> 'resigned' OR end_date >= ${start}::date) ORDER BY staff_no`;
    const old = Object.fromEntries((await sql`SELECT staff_id, inputs, note FROM payslips WHERE run_id = ${run.id}`).map(p => [p.staff_id, p]));
    const missing = [], qs = [], keep = [];
    for (const s of staff) {
      // freelancers are always listed (fee entered per month); staff need a basic salary (T = commission-only may have none)
      const free = /^MIT-F/.test(s.staff_no);
      if (!free && !/^MIT-T/.test(s.staff_no) && !(Number(s.basic) > 0)) { missing.push(s.staff_no); continue; }
      const c = await slipFor(s, m, old[s.id]?.inputs?.items, W);
      qs.push(sql.query(UPSERT, slipVals(run.id, s, c, old[s.id]?.note)));
      keep.push(s.id);
    }
    qs.push(sql`DELETE FROM payslips WHERE run_id = ${run.id} AND NOT (staff_id = ANY(${keep}::int[]))`);
    await sql.transaction(qs);
    await audit(me.username, 'Calculated payroll', `${m} · ${keep.length} payslips${missing.length ? ' · no salary: ' + missing.join(', ') : ''}`);
    return { ok: true, n: keep.length, missing };
  },
  async slipEdit(me, b) {
    need(me, 'pay');
    const p = (await sql`SELECT p.*, r.month, r.status FROM payslips p JOIN payroll_runs r ON r.id = p.run_id WHERE p.id = ${Number(b.id)}`)[0];
    if (!p) throw new Err('t_stale');
    if (p.status === 'locked') throw new Err('payroll_locked');
    const s = (await sql`SELECT * FROM staff WHERE id = ${p.staff_id}`)[0];
    const items = itemsOf(b);
    const c = await slipFor(s, p.month, items, await work());
    await sql.query(UPSERT, slipVals(p.run_id, s, c, opt(b.note, 300)));
    await audit(me.username, 'Edited payslip', `${p.month} · ${s.staff_no} · net ${c.net}`);
    return { ok: true };
  },
  async payLock(me, b) {
    need(me, 'pay_lock');
    const m = month(b.month);
    const r = await sql`UPDATE payroll_runs SET status = 'locked', locked_by = ${me.username}, locked_at = now()
      WHERE month = ${m} AND status = 'draft' AND EXISTS (SELECT 1 FROM payslips WHERE run_id = payroll_runs.id) RETURNING id`;
    if (!r[0]) throw new Err('t_stale');
    await audit(me.username, 'Locked payroll', m);
    return { ok: true };
  },
  async payUnlock(me, b) {
    need(me, 'pay_unlock');
    const m = month(b.month);
    const later = await sql`SELECT month FROM payroll_runs WHERE status = 'locked' AND month > ${m} AND left(month, 4) = ${m.slice(0, 4)} LIMIT 1`;
    if (later[0]) throw new Err('t_laterlocked');
    const r = await sql`UPDATE payroll_runs SET status = 'draft', locked_by = NULL, locked_at = NULL WHERE month = ${m} AND status = 'locked' RETURNING id`;
    if (!r[0]) throw new Err('t_stale');
    await audit(me.username, 'Unlocked payroll', `${m} · ${str(b.reason, 200)}`);
    return { ok: true };
  },

  // ----- settings -----
  async settingsSave(me, b) {
    need(me, 'settings');
    const c = b.company || {}, w = b.work || {};
    const company = { name: str(c.name, 120) || 'MOVE INDUSTRIAL TECHNOLOGY SDN BHD', reg: str(c.reg, 40), address: str(c.address, 300),
      epfEmployerNo: str(c.epfEmployerNo, 30), socsoEmployerNo: str(c.socsoEmployerNo, 30), taxEmployerNo: str(c.taxEmployerNo, 30) };
    const num = (v, lo, hi, d) => { const x = Number(v); return Number.isFinite(x) && x >= lo && x <= hi ? x : d; };
    const wk = { start: time(w.start) || '09:00', end: time(w.end) || '18:00', grace: num(w.grace, 0, 120, 10), dayDivisor: num(w.dayDivisor, 20, 31, 26),
      dayHours: num(w.dayHours, 1, 12, 8), otNormal: num(w.otNormal, 1, 5, 1.5), otRest: num(w.otRest, 1, 5, 2), otPh: num(w.otPh, 1, 5, 3),
      restDays: Array.isArray(w.restDays) ? w.restDays.map(Number).filter(x => x >= 0 && x <= 6) : [0] };
    await sql`UPDATE settings SET value = ${JSON.stringify(company)}::jsonb, updated_by = ${me.username}, updated_at = now() WHERE key = 'company'`;
    await sql`UPDATE settings SET value = ${JSON.stringify(wk)}::jsonb, updated_by = ${me.username}, updated_at = now() WHERE key = 'work'`;
    await audit(me.username, 'Settings', `work ${wk.start}-${wk.end}, grace ${wk.grace} min, OT ${wk.otNormal}/${wk.otRest}/${wk.otPh}`);
    return { ok: true };
  },
  async holidaySave(me, b) {
    need(me, 'settings');
    const d = date(b.date), name = str(b.name, 80); if (!name) throw new Err('t_missing');
    await sql`INSERT INTO holidays (hdate, name) VALUES (${d}, ${name}) ON CONFLICT (hdate) DO UPDATE SET name = EXCLUDED.name`;
    await audit(me.username, 'Public holiday', `${d} · ${name}`);
    return { ok: true };
  },
  async holidayDel(me, b) {
    need(me, 'settings');
    const d = date(b.date);
    await sql`DELETE FROM holidays WHERE hdate = ${d}`;
    await audit(me.username, 'Removed public holiday', d);
    return { ok: true };
  },

  // ----- users -----
  // Master Admin (Admin Panel): any level, incl. HOD. HOD (Users): levels below HOD, reporting to them.
  // Each user below HOD gets the functions their HOD switches on (funcs); none chosen = the level's defaults.
  async userCreate(me, b) {
    need(me, 'users');
    const username = str(b.u, 40).toLowerCase(), name = str(b.name, 120);
    if (!/^[a-z0-9._@-]{3,40}$/.test(username)) throw new Err('t_uformat');
    if (!name) throw new Err('t_missing');
    const level = str(b.level, 12).toUpperCase();
    if (!LEVELS.includes(level) || !below(me, level)) throw new Err('t_denied');
    const to = await reportsTo(me, level, b.to);
    const pw = String(b.pw || '');
    if (pw.length < 6) throw new Err('t_pwshort');
    const f = funcsOf(level, b.funcs);
    const sid = await staffNoFor(b.sid, null);
    const r = await sql`INSERT INTO users (username, password_hash, name, role, position, reports_to, phone, email, created_by, must_change, funcs, staff_no)
      VALUES (${username}, ${await bcrypt.hash(pw, 10)}, ${name}, ${level}, ${opt(b.position, 80)}, ${to}, ${opt(b.phone, 60)}, ${opt(b.email, 160)}, ${me.username}, true, ${f}, ${sid})
      ON CONFLICT (username) DO NOTHING RETURNING id`;
    if (!r[0]) throw new Err('t_uexists');
    await audit(me.username, 'Created user', `${username} · ${name} · ${level}${f ? ' · ' + f.join(', ') : ''}`);
    return { ok: true };
  },
  async userEdit(me, b) {
    need(me, 'users');
    const t = (await sql`SELECT * FROM users WHERE username = ${str(b.u, 40)}`)[0];
    if (!canManage(me, t)) throw new Err('t_denied');
    let level = t.role;
    const L = str(b.level, 12).toUpperCase();
    if (LEVELS.includes(L)) { if (!below(me, L)) throw new Err('t_denied'); level = L; }
    const to = await reportsTo(me, level, b.to ?? t.reports_to);
    if (t.role === 'HOD' && (level !== 'HOD' || b.on === false)) {
      const team = await sql`SELECT 1 FROM users WHERE reports_to = ${t.username} AND active LIMIT 1`;
      if (team[0]) throw new Err('t_hasteam');
    }
    const f = funcsOf(level, b.funcs);
    await sql`UPDATE users SET name = ${str(b.name, 120) || t.name}, role = ${level}, reports_to = ${to}, position = ${opt(b.position, 80)},
      phone = ${opt(b.phone, 60)}, email = ${opt(b.email, 160)}, active = ${b.on !== false}, funcs = ${f},
      staff_no = ${str(b.sid) ? await staffNoFor(b.sid, t.id) : t.staff_no} WHERE id = ${t.id}`;
    await audit(me.username, 'Edited user', `${t.username} · ${level}${f ? ' · ' + f.join(', ') : ''}${b.on === false ? ' · disabled' : ''}`);
    return { ok: true };
  },
  async userReset(me, b) {
    need(me, 'users');
    const t = (await sql`SELECT * FROM users WHERE username = ${str(b.u, 40)}`)[0];
    if (!canManage(me, t)) throw new Err('t_denied');
    const pw = String(b.pw || '');
    if (pw.length < 6) throw new Err('t_pwshort');
    await sql`UPDATE users SET password_hash = ${await bcrypt.hash(pw, 10)}, must_change = true WHERE id = ${t.id}`;
    await audit(me.username, 'Set password', t.username);
    return { ok: true };
  },
  async myPassword(me, b) {
    const u = (await sql`SELECT password_hash FROM users WHERE id = ${me.id}`)[0];
    if (!(await bcrypt.compare(String(b.old || ''), u.password_hash))) throw new Err('t_oldpw');
    const pw = String(b.pw || '');
    if (pw.length < 6) throw new Err('t_pwshort');
    if (await bcrypt.compare(pw, u.password_hash)) throw new Err('t_samepw');
    await sql`UPDATE users SET password_hash = ${await bcrypt.hash(pw, 10)}, must_change = false WHERE id = ${me.id}`;
    await audit(me.username, 'Changed own password', null);
    return { ok: true };
  },
};

export async function POST(req) {
  const me = await currentUser();
  if (!me) return Response.json({ error: 'session' }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const fn = A[b.op];
  if (!fn) return Response.json({ error: 't_denied' }, { status: 400 });
  if (me.must_change && b.op !== 'myPassword') return Response.json({ error: 'mustChange' }, { status: 403 });
  try {
    return Response.json(await fn(me, b));
  } catch (e) {
    if (e instanceof Err) return Response.json({ error: e.key }, { status: 400 });
    const m = String(e?.message || '');
    if (m.includes('payroll_locked')) return Response.json({ error: 'payroll_locked' }, { status: 400 });
    if (e?.code === '23505') return Response.json({ error: 't_retry' }, { status: 409 });
    if (e?.code === '23514' || e?.code === '22P02' || e?.code === '22008') return Response.json({ error: 't_badnum' }, { status: 400 });
    console.error('action', b.op, e);
    return Response.json({ error: 't_server' }, { status: 500 });
  }
}
