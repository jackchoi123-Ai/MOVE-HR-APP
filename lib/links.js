// Read-only links to the other MOVE apps' /api/staff-feed (staff records only — no passwords).
// Every app holds the same HR_LINK_KEY; no database credentials are shared.
// assign: the app keeps a staff no. on its accounts and accepts the HR number back (POST /api/staff-feed).
export const APPS = [
  { key: 'accounting', dept: 'ACCOUNT', assign: true, url: process.env.ACCOUNTING_APP_URL || 'https://move-accounting-app.vercel.app' },
  { key: 'sales', dept: 'SALES', assign: true, url: process.env.SALES_APP_URL || 'https://move-sales-app.vercel.app' },
  { key: 'production', dept: 'PRODUCTION', assign: true, url: process.env.PRODUCTION_APP_URL || 'https://move-production-app.vercel.app' },
  // After Sales has its own key, held here as AFTERSALES_LINK_KEY
  { key: 'aftersales', dept: 'AFTER SALES', assign: true, keyEnv: 'AFTERSALES_LINK_KEY', url: process.env.AFTERSALES_APP_URL || 'https://move-aftersales-app.vercel.app' },
  // The Management App only checks staff numbers here when it opens an account; it is not synced.
  { key: 'management', dept: 'MANAGEMENT', assign: false, sync: false, keyEnv: 'MANAGEMENT_LINK_KEY', url: process.env.MANAGEMENT_APP_URL || 'https://move-mgt-app.vercel.app' },
];
export const linkKey = app => process.env[app.keyEnv || 'HR_LINK_KEY'];
export const linked = () => !!process.env.HR_LINK_KEY;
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
  const res = await fetch(`${app.url}/api/staff-feed`, {
    method: 'POST',
    headers: { 'x-link-key': linkKey(app), 'content-type': 'application/json' },
    body: JSON.stringify({ assign }), cache: 'no-store', signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error('http_' + res.status);
  return res.json();
}
