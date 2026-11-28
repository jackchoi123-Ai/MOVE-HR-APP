import { timingSafeEqual } from 'crypto';
import { APPS, linkKey } from '@/lib/links';
import { staffForAccount } from '@/lib/staffno';

// Issues the company-wide staff no. (MIT-C0001 …) for a new account in another MOVE app.
// The same person always gets the same number; a new person gets the next one.
// Auth: header x-link-key must equal that app's link key (HR_LINK_KEY, or AFTERSALES_LINK_KEY for After Sales).
//   POST { app, username, name, level, dept, position, phone, email, joinDate }  →  { staffId }
export const dynamic = 'force-dynamic';
function keyOk(req, app) {
  const want = linkKey(app) || '', got = req.headers.get('x-link-key') || '';
  return !!want && got.length === want.length && timingSafeEqual(Buffer.from(got), Buffer.from(want));
}
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const app = APPS.find(a => a.key === b.app);
  if (!app || !keyOk(req, app)) return Response.json({ error: 'key' }, { status: 401 });
  const username = String(b.username || '').trim().slice(0, 60);
  if (!username) return Response.json({ error: 'bad_request' }, { status: 400 });
  const s = await staffForAccount(app, {
    username, name: String(b.name || '').trim().slice(0, 120), level: b.level, dept: b.dept,
    position: b.position || null, phone: b.phone || null, email: b.email || null,
    joinDate: /^\d{4}-\d{2}-\d{2}$/.test(String(b.joinDate || '')) ? b.joinDate : null, active: b.active !== false,
  });
  return Response.json({ staffId: s.staff_no, created: s.created });
}
