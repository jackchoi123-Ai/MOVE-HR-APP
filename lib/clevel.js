// C Level access (staff type C).
// A C Level person is registered in HR like everyone else. On the staff record HR chooses which systems they may use
// (All Department, or Selected Department) and whether they may approve and/or edit there; with neither, it is view-only.
// Their single password lives here in HR (users row with clevel = true, username = their Staff ID). The other MOVE systems
// ask HR at sign-in (/api/c-auth) and keep a local C Level account that follows what HR says.
import { randomBytes } from 'crypto';
import bcrypt from 'bcryptjs';
import { APPS, linkKey } from './links';

export const C_APPS = ['sales', 'production', 'accounting', 'aftersales', 'hr', 'management'];
export const isCNo = no => /^MIT-C\d{4,}$/.test(String(no || ''));
export const cAppsOf = s => (!s || !s.c_scope ? [] : s.c_scope === 'all' ? C_APPS : (s.c_apps || []).filter(a => C_APPS.includes(a)));
// has a C Level sign-in at all (approved, type C, not resigned / deleted, given at least one system)
export const cOn = s => !!s && s.reg_status === 'approved' && isCNo(s.staff_no) && s.status !== 'resigned' && cAppsOf(s).length > 0;

// Read the access fields from a staff form. Only type C keeps them.
export function cAccessIn(b, kind) {
  if (kind !== 'C') return { c_scope: null, c_apps: null, c_approve: false, c_edit: false };
  const scope = ['all', 'selected'].includes(b.cScope) ? b.cScope : null;
  const apps = scope === 'selected' ? [...new Set((Array.isArray(b.cApps) ? b.cApps : []).map(String))].filter(a => C_APPS.includes(a)) : null;
  return { c_scope: scope === 'selected' && !apps.length ? null : scope, c_apps: apps, c_approve: !!b.cApprove, c_edit: !!b.cEdit };
}
export const cLabel = s => (!s?.c_scope ? 'no access' : `${s.c_scope === 'all' ? 'all departments' : cAppsOf(s).join(', ')} · ${[s.c_approve && 'approve', s.c_edit && 'edit'].filter(Boolean).join(' + ') || 'view only'}`);

// a readable first password: 10 letters / digits without look-alikes
export function tempPassword() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  return [...randomBytes(10)].map(x => abc[x % abc.length]).join('');
}

// Make the HR sign-in row match the staff record. Returns { password } when a new sign-in was opened (shown once).
export async function syncCUser(sql, s) {
  const u = (await sql`SELECT id, active FROM users WHERE clevel AND c_staff = ${s.staff_no}`)[0];
  if (!cOn(s)) {
    if (u?.active) await sql`UPDATE users SET active = false WHERE id = ${u.id}`;
    return { opened: false, closed: !!u?.active };
  }
  if (u) {
    await sql`UPDATE users SET name = ${s.name}, email = ${s.email || null}, phone = ${s.phone || null}, position = ${s.position || 'C Level'}, active = true WHERE id = ${u.id}`;
    return { opened: false };
  }
  const password = tempPassword();
  await sql`INSERT INTO users (username, password_hash, name, role, position, phone, email, active, must_change, created_by, clevel, c_staff)
    VALUES (${s.staff_no}, ${await bcrypt.hash(password, 10)}, ${s.name}, 'HOD', ${s.position || 'C Level'}, ${s.phone || null}, ${s.email || null}, true, false, 'hr-clevel', true, ${s.staff_no})`;
  return { opened: true, password };
}

// Tell every other MOVE system what this person may now do there (opens nothing; switches their local C Level account on / off).
export async function pushCLevel(s) {
  const apps = cAppsOf(s), on = cOn(s), out = [];
  for (const app of APPS) {
    const item = { staffId: s.staff_no, name: s.name, nickname: s.nickname || null, position: s.position || null,
      active: on && apps.includes(app.key), approve: !!s.c_approve, edit: !!s.c_edit };
    try {
      if (!linkKey(app)) throw new Error('not_linked');
      const res = await fetch(`${app.url}${app.assign ? '/api/staff-feed' : '/api/hr-staff'}`, {
        method: 'POST', headers: { 'x-link-key': linkKey(app), 'content-type': 'application/json' },
        body: JSON.stringify({ clevel: [item] }), cache: 'no-store', signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error('http_' + res.status);
      out.push({ app: app.key, ok: true });
    } catch (e) {
      out.push({ app: app.key, ok: false, error: String(e.message || e) });
    }
  }
  return out;
}

// The C Level record behind a sign-in name: Staff ID or the email on the staff record
export async function cFind(sql, id) {
  const v = String(id || '').trim();
  if (!v) return null;
  const rows = await sql`SELECT s.*, u.id AS uid, u.password_hash, u.active AS uactive, u.username
    FROM users u JOIN staff s ON s.staff_no = u.c_staff
    WHERE u.clevel AND s.reg_status = 'approved' AND (upper(s.staff_no) = upper(${v}) OR (${v.includes('@')} AND lower(s.email) = lower(${v})))`;
  return rows.length === 1 ? rows[0] : null;
}
