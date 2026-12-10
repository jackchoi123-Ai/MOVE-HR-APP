import bcrypt from 'bcryptjs';
import { sql } from '@/lib/db';
import { createSession } from '@/lib/auth';
import { guardKeys, isBlocked, recordFail, clearFails } from '@/lib/loginGuard';
import { cFind, cAppsOf, cOn } from '@/lib/clevel';

export async function POST(req) {
  const { username, password } = await req.json().catch(() => ({}));
  if (!username || !password) return Response.json({ error: 'badLogin' }, { status: 400 });
  const g = guardKeys(req, username);
  if (await isBlocked(g)) return Response.json({ error: 'tooMany' }, { status: 429 });
  const rows = await sql`SELECT id, password_hash, active, clevel FROM users WHERE lower(username) = lower(${String(username).trim()})`;
  let u = rows[0];
  // C Level: sign in with Staff ID or the email on their staff record
  let c = u?.clevel || !u ? await cFind(sql, username) : null;
  if (!u && c) u = { id: c.uid, password_hash: c.password_hash, active: c.uactive, clevel: true };
  if (!u || !(await bcrypt.compare(String(password), u.password_hash))) {
    await recordFail(g);
    return Response.json({ error: (await isBlocked(g)) ? 'tooMany' : 'badLogin' }, { status: 401 });
  }
  await clearFails(g);
  if (!u.active) return Response.json({ error: 'disabledAcc' }, { status: 403 });
  if (u.clevel && (!c || !cOn(c) || !cAppsOf(c).includes('hr'))) return Response.json({ error: 'noAccess' }, { status: 403 });
  await createSession(u.id);
  return Response.json({ ok: true });
}
