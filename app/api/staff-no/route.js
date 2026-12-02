import { timingSafeEqual } from 'crypto';
import { sql } from '@/lib/db';
import { APPS, linkKey } from '@/lib/links';
import { linkAccount } from '@/lib/staffno';

// Before another MOVE app opens an account, it checks here that the staff no. was issued by HR.
// People are registered in HR first; this never creates anyone.
// Auth: header x-link-key must equal that app's link key (HR_LINK_KEY, AFTERSALES_LINK_KEY or MANAGEMENT_LINK_KEY).
//   POST { app, staffId, username, check? }
//     → { staffId, name, nickname, dept, position }   name = full name; nickname is what the app prints on documents   the account is linked to that person (check: true only looks it up)
//     → 404 { error: 'unknown' }            HR has no such staff no.
//     → 409 { error: 'resigned' }           that person has left
//     → 409 { error: 'used', username }     that person already has another account in this app
export const dynamic = 'force-dynamic';
function keyOk(req, app) {
  const want = linkKey(app) || '', got = req.headers.get('x-link-key') || '';
  return !!want && got.length === want.length && timingSafeEqual(Buffer.from(got), Buffer.from(want));
}
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const app = APPS.find(a => a.key === b.app);
  if (!app || !keyOk(req, app)) return Response.json({ error: 'key' }, { status: 401 });
  const staffId = String(b.staffId || '').trim().toUpperCase().slice(0, 20);
  const username = String(b.username || '').trim().slice(0, 120);
  if (!staffId || (!b.check && !username)) return Response.json({ error: 'bad_request' }, { status: 400 });
  const s = (await sql`SELECT id, staff_no, name, nickname, dept, position, status FROM staff WHERE staff_no = ${staffId} AND reg_status = 'approved'`)[0];
  if (!s) return Response.json({ error: 'unknown' }, { status: 404 });
  if (s.status === 'resigned') return Response.json({ error: 'resigned', name: s.name }, { status: 409 });
  const other = (await sql`SELECT username FROM staff_accounts WHERE staff_id = ${s.id} AND app = ${app.key} AND username <> ${username}`)[0];
  if (other) return Response.json({ error: 'used', username: other.username, name: s.name }, { status: 409 });
  if (!b.check) await linkAccount(s.id, app, username, true);
  return Response.json({ staffId: s.staff_no, name: s.name, nickname: s.nickname || null, dept: s.dept, position: s.position });
}
