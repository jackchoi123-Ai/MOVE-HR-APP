// Read-only links to the other MOVE apps' /api/staff-feed (staff records only — no passwords).
// Every app holds the same HR_LINK_KEY; no database credentials are shared.
// assign: the app keeps a staff no. on its accounts and accepts the HR number back (POST /api/staff-feed).
export const APPS = [
  { key: 'accounting', dept: 'ACCOUNT', assign: true, url: process.env.ACCOUNTING_APP_URL || (process.env.VERCEL ? 'https://move-accounting-app.vercel.app' : 'https://account.mit-move.app') },
  { key: 'sales', dept: 'SALES', assign: true, url: process.env.SALES_APP_URL || (process.env.VERCEL ? 'https://move-sales-app.vercel.app' : 'https://sales.mit-move.app') },
  { key: 'production', dept: 'PRODUCTION', assign: true, url: process.env.PRODUCTION_APP_URL || (process.env.VERCEL ? 'https://move-production-app.vercel.app' : 'https://production.mit-move.app') },
  // After Sales has its own key, held here as AFTERSALES_LINK_KEY
  { key: 'aftersales', dept: 'AFTER SALES', assign: true, keyEnv: 'AFTERSALES_LINK_KEY', url: process.env.AFTERSALES_APP_URL || (process.env.VERCEL ? 'https://move-aftersales-app.vercel.app' : 'https://aftersales.mit-move.app') },
  // The Management App only checks staff numbers here when it opens an account; it is not synced.
  { key: 'management', dept: 'MANAGEMENT', assign: false, sync: false, keyEnv: 'MANAGEMENT_LINK_KEY', url: process.env.MANAGEMENT_APP_URL || (process.env.VERCEL ? 'https://move-mgt-app.vercel.app' : 'https://mgt.mit-move.app') },
];
export const linkKey = app => (process.env[app.keyEnv || 'HR_LINK_KEY'] || process.env.MOVE_LINK_KEY);
export const linked = () => !!(process.env.HR_LINK_KEY || process.env.MOVE_LINK_KEY);
export async function staffFeed(app) {
  if (!linkKey(app)) throw new Error('not_linked');
  const res = await fetch(`${app.url}/api/staff-feed`, {
    headers: { 'x-link-key': linkKey(app) }, cache: 'no-store', signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error('http_' + res.status);
  return res.json();
}

/** Tell an app which HR staff no. belongs to each of its accounts. */
export async function assignStaffNos(app, assign) {
  if (!linkKey(app)) throw new Error('not_linked');
  const res = await fetch(`${app.url}${app.assignPath || '/api/staff-feed'}`, {
    method: 'POST',
    headers: { 'x-link-key': linkKey(app), 'content-type': 'application/json' },
    body: JSON.stringify({ assign }), cache: 'no-store', signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error('http_' + res.status);
  return res.json();
}

// HR is the source of each person's details. pushStaff sends the HR record to every account the person has in the
// other MOVE apps (staff_accounts): Staff ID, full name, nickname, job title, phone and email.
// Called after every staff save and from the "Sync to other MOVE apps" button. Never throws; returns one line per app.
export const profileOf = s => ({
  staffId: s.staff_no, name: s.name, nickname: s.nickname || null, position: s.position || null, phone: s.phone || null, email: s.email || null,
});
export async function pushStaff(sql, s) {
  const accs = await sql`SELECT app, username FROM staff_accounts WHERE staff_id = ${s.id}`;
  const out = [];
  for (const app of APPS) {
    const users = accs.filter(a => a.app === app.key).map(a => a.username);
    if (!users.length) continue;
    const assign = users.map(username => ({ username, ...profileOf(s) }));
    try {
      if (!linkKey(app)) throw new Error('not_linked');
      const res = await fetch(`${app.url}${app.assign ? '/api/staff-feed' : '/api/hr-staff'}`, {
        method: 'POST', headers: { 'x-link-key': linkKey(app), 'content-type': 'application/json' },
        body: JSON.stringify({ assign }), cache: 'no-store', signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error('http_' + res.status);
      const j = await res.json().catch(() => ({}));
      out.push({ app: app.key, users, ok: true, updated: j.updated ?? null });
    } catch (e) {
      out.push({ app: app.key, users, ok: false, error: String(e.message || e) });
    }
  }
  return out;
}
