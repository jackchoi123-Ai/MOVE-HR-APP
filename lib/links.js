// Read-only links to the other MOVE apps' /api/staff-feed (staff records only — no passwords).
// Every app holds the same HR_LINK_KEY; no database credentials are shared.
export const APPS = [
  { key: 'accounting', dept: 'ACCOUNT', url: process.env.ACCOUNTING_APP_URL || 'https://move-accounting-app.vercel.app' },
  { key: 'sales', dept: 'SALES', url: process.env.SALES_APP_URL || 'https://move-sales-app.vercel.app' },
  { key: 'production', dept: 'PRODUCTION', url: process.env.PRODUCTION_APP_URL || 'https://move-production-app.vercel.app' },
];
export const linked = () => !!process.env.HR_LINK_KEY;
export async function staffFeed(app) {
  if (!process.env.HR_LINK_KEY) throw new Error('not_linked');
  const res = await fetch(`${app.url}/api/staff-feed`, {
    headers: { 'x-link-key': process.env.HR_LINK_KEY }, cache: 'no-store', signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error('http_' + res.status);
  return res.json();
}
