import { sql } from './db';

// One staff number per person across every MOVE app: MIT-C0001
//   MIT  company (Move Industrial Technology)
//   C    founding team · M management · B staff · I part-time · T commission-only sales partner / trial (no basic salary)
//   0001 one running number for the whole company, in the order people were added
// HR is the only place that issues these numbers; the other apps ask HR (POST /api/staff-no)
// or receive them when HR syncs.
export const KINDS = ['C', 'M', 'B', 'I', 'T'];
export const MIT_RE = /^MIT-[CMBIT]\d{4,}$/;
const MGMT = ['HOD', 'SUP', 'DIRECTOR', 'DIR', 'MANAGER', 'MGR', 'HEAD'];

/** Best guess for an account synced from another app — HR can change it afterwards. Never guesses C. */
export const kindFor = level => (MGMT.includes(String(level || '').toUpperCase()) ? 'M' : 'B');

export async function nextStaffNo(kind) {
  const k = KINDS.includes(kind) ? kind : 'B';
  const r = await sql`SELECT COALESCE(MAX(substring(staff_no from '^MIT-[CMBIT]([0-9]+)$')::int), 0) + 1 AS n FROM staff`;
  return `MIT-${k}${String(r[0].n).padStart(4, '0')}`;
}

/** Runs insert(no) with the next free number; retries if someone else took it at the same moment. */
export async function withNextStaffNo(kind, insert) {
  for (let i = 0; i < 5; i++) {
    const no = await nextStaffNo(kind);
    try {
      const id = await insert(no);
      if (id) return { id, no };
    } catch (e) {
      if (!/duplicate key|unique/i.test(String(e?.message))) throw e;
    }
  }
  throw new Error('staff_no_busy');
}

/** Change C / M / B on an existing MIT number, keeping its running number. */
export const withKind = (no, kind) => (MIT_RE.test(no) && KINDS.includes(kind) ? no.replace(/^MIT-[CMBIT]/, `MIT-${kind}`) : no);

/** Find the HR person behind an app account, or create one. Returns { id, staff_no, created }. */
export async function staffForAccount(app, p) {
  const user = String(p.username || '').trim();
  const link = (await sql`SELECT s.id, s.staff_no FROM staff_accounts a JOIN staff s ON s.id = a.staff_id WHERE a.app = ${app.key} AND a.username = ${user}`)[0];
  if (link) return { ...link, created: false };
  // older records kept the account on the staff row itself
  let s = (await sql`SELECT id, staff_no FROM staff WHERE source = ${app.key} AND ext_user = ${user}`)[0];
  const sid = String(p.staffId || '').trim().toUpperCase();
  if (!s && sid) s = (await sql`SELECT id, staff_no FROM staff WHERE staff_no = ${sid}`)[0];
  let created = false;
  if (!s) {
    const name = String(p.name || user).trim().slice(0, 120);
    const dept = p.dept || app.dept;
    const { id, no } = await withNextStaffNo(kindFor(p.level), async no => {
      const r = await sql`INSERT INTO staff (staff_no, name, dept, position, phone, email, join_date, status, source, ext_user, ext_active, synced_at, created_by)
        VALUES (${no}, ${name}, ${dept}, ${p.position || null}, ${p.phone || null}, ${p.email || null}, ${p.joinDate || null}, 'active',
          ${app.key}, ${user}, ${p.active !== false}, now(), ${'sync:' + app.key}) ON CONFLICT DO NOTHING RETURNING id`;
      return r[0]?.id;
    });
    s = { id, staff_no: no };
    created = true;
  }
  await sql`INSERT INTO staff_accounts (staff_id, app, username, active, synced_at) VALUES (${s.id}, ${app.key}, ${user}, ${p.active !== false}, now())
    ON CONFLICT (app, username) DO UPDATE SET staff_id = EXCLUDED.staff_id, active = EXCLUDED.active, synced_at = now()`;
  return { ...s, created };
}
