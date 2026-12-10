import { sql } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { can, canManage, permsOf, FUNCS, DEFAULTS, LEVELS } from '@/lib/perms';
import { linked, APPS } from '@/lib/links';
import { dd, ts, n, staffOut } from '@/lib/fmt';

export const dynamic = 'force-dynamic';

export async function GET() {
  const me = await currentUser();
  if (!me) return Response.json({ me: null }, { status: 401 });
  const [settings, staff, leaves, holidays, runs, users, audit] = await Promise.all([
    sql`SELECT key, value FROM settings`,
    sql`SELECT * FROM staff WHERE reg_status <> 'deleted' ORDER BY staff_no NULLS LAST, id`,
    sql`SELECT * FROM leaves WHERE to_date >= date_trunc('year', current_date) - interval '1 year' OR status = 'pending' ORDER BY from_date DESC, id DESC LIMIT 3000`,
    sql`SELECT * FROM holidays ORDER BY hdate`,
    sql`SELECT r.*, (SELECT count(*)::int FROM payslips p WHERE p.run_id = r.id) AS slips, (SELECT coalesce(sum(net), 0) FROM payslips p WHERE p.run_id = r.id) AS net
        FROM payroll_runs r ORDER BY month DESC LIMIT 60`,
    sql`SELECT username, name, role, position, reports_to, phone, email, active, created_by, funcs, staff_no FROM users WHERE NOT clevel ORDER BY id`,
    can(me, 'audit') ? sql`SELECT * FROM audit ORDER BY id DESC LIMIT 300` : [],
  ]);
  const boss = (me.role === 'MA' || me.role === 'HOD') && (!me.clevel || !!me.c?.approve);
  const cUsers = await sql`SELECT c_staff FROM users WHERE clevel AND active`;
  const cOpen = new Set(cUsers.map(u => u.c_staff));
  const S = Object.fromEntries(settings.map(s => [s.key, s.value]));
  return Response.json({
    roles: { levels: LEVELS, funcs: FUNCS, defaults: DEFAULTS },
    me: { u: me.username, name: me.name, role: me.role, position: me.position, perms: me.perms, mustChange: me.must_change, clevel: me.clevel ? me.c : null },
    linked: linked(), apps: APPS.map(a => a.key),
    company: S.company || {}, work: S.work || {},
    // salary and bank details only go to people with a payroll function
    // only approved people are in the staff list; salary and bank details only go to people with a payroll function
    staff: staff.filter(s => s.reg_status === 'approved').map(s => { const o = staffOut(s, true); o.cOpen = cOpen.has(s.staff_no); if (!can(me, 'pay_edit') && !can(me, 'pay')) { o.basic = null; o.allowance = null; o.acc = null; o.bank = null; } return o; }),
    // new-staff forms waiting for approval (drafts are shown to their writer, and to HOD / Master Admin)
    regs: staff.filter(s => s.reg_status !== 'approved' && (boss || s.created_by === me.username || s.reg_status === 'submitted')).map(s => ({
      ...staffOut(s, true), basic: null, allowance: null, acc: null, bank: null,
      reg: s.reg_status, kind: s.reg_kind, note: s.reg_note, by: s.created_by, subBy: s.submitted_by, subAt: ts(s.submitted_at) })),
    boss,
    hodStaffEdit: (S.access || {}).hodStaffEdit !== false,
    staffEdit: me.clevel ? !!me.c?.edit : me.role === 'MA' || (me.role === 'HOD' && (S.access || {}).hodStaffEdit !== false),
    leaves: leaves.map(l => ({ id: l.id, sid: l.staff_id, type: l.type, from: dd(l.from_date), to: dd(l.to_date), days: n(l.days), reason: l.reason,
      status: l.status, by: l.created_by, decidedBy: l.decided_by, decidedAt: ts(l.decided_at), at: ts(l.created_at) })),
    holidays: holidays.map(h => ({ date: dd(h.hdate), name: h.name })),
    runs: runs.map(r => ({ id: r.id, month: r.month, status: r.status, by: r.created_by, lockedBy: r.locked_by, lockedAt: ts(r.locked_at), slips: r.slips, net: n(r.net) })),
    users: can(me, 'users') ? users.filter(u => me.role === 'MA' || u.reports_to === me.username || u.username === me.username).map(u => ({
      u: u.username, name: u.name, role: u.role, position: u.position, to: u.reports_to, phone: u.phone, email: u.email, on: u.active, by: u.created_by,
      sid: u.staff_no, funcs: u.role === 'MA' ? null : permsOf(u), custom: Array.isArray(u.funcs), mine: canManage(me, u) })) : [],
    names: Object.fromEntries(users.map(u => [u.username, u.name])),
    audit: audit.map(a => ({ at: ts(a.at), who: a.who, action: a.action, detail: a.detail })),
  });
}
