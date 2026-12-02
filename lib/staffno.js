import { sql } from './db';

// One staff number per person across every MOVE app: MIT-C0001
//   MIT  company (Move Industrial Technology)
//   C    founding team · M management · B staff · I part-time · T commission-only sales partner / trial (no basic salary)
//   F    freelance — numbered on their own (MIT-F0001, MIT-F0002 …) and left out of the company running number and headcount
//   0001 one running number for the whole company, in the order people were added
// HR is the only place that issues these numbers: a person is registered in HR first, and only then can
// a HOD, Master Admin or C-Level open an account for them in another app, by entering that staff no.
// (POST /api/staff-no checks it and links the account.)
export const KINDS = ['C', 'M', 'B', 'I', 'T', 'F'];
export const MIT_RE = /^MIT-[CMBITF]\d{4,}$/;
export const isFreelance = no => /^MIT-F\d+$/.test(no || '');

export async function nextStaffNo(kind) {
  const k = KINDS.includes(kind) ? kind : 'B';
  const r = k === 'F'
    ? await sql`SELECT COALESCE(MAX(substring(staff_no from '^MIT-F([0-9]+)$')::int), 0) + 1 AS n FROM staff`
    : await sql`SELECT COALESCE(MAX(substring(staff_no from '^MIT-[CMBIT]([0-9]+)$')::int), 0) + 1 AS n FROM staff`;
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

/** Change the letter on an existing MIT number, keeping its running number. Moving into or out of F (freelance)
 * changes series, so the caller issues a new number instead (null here). */
export const withKind = (no, kind) => {
  if (!MIT_RE.test(no) || !KINDS.includes(kind)) return no;
  if ((kind === 'F') !== isFreelance(no)) return null;
  return no.replace(/^MIT-[CMBITF]/, `MIT-${kind}`);
};

/** The HR person behind an app account, if HR knows it: by an account already linked, by the
 * staff no. the app holds, or by an older record that kept the account on the staff row itself.
 * Never creates anyone — people are registered in HR first. Links the account when found. */
export async function staffForAccount(app, p) {
  const user = String(p.username || '').trim();
  let s = (await sql`SELECT s.id, s.staff_no, s.nickname FROM staff_accounts a JOIN staff s ON s.id = a.staff_id WHERE a.app = ${app.key} AND a.username = ${user} AND s.reg_status = 'approved'`)[0];
  const sid = String(p.staffId || '').trim().toUpperCase();
  if (!s && sid) s = (await sql`SELECT id, staff_no, nickname FROM staff WHERE staff_no = ${sid} AND reg_status = 'approved'`)[0];
  if (!s) s = (await sql`SELECT id, staff_no, nickname FROM staff WHERE source = ${app.key} AND ext_user = ${user} AND reg_status = 'approved'`)[0];
  if (!s) return null;
  await linkAccount(s.id, app, user, p.active !== false);
  return s;
}

export async function linkAccount(staffId, app, username, active = true) {
  await sql`INSERT INTO staff_accounts (staff_id, app, username, active, synced_at) VALUES (${staffId}, ${app.key}, ${username}, ${active}, now())
    ON CONFLICT (app, username) DO UPDATE SET staff_id = EXCLUDED.staff_id, active = EXCLUDED.active, synced_at = now()`;
}
