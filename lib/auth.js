import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { sql } from './db';
import { permsOf } from './perms';
import { cOn, cAppsOf } from './clevel';

const COOKIE = 'mhr_session';
const key = () => new TextEncoder().encode(process.env.AUTH_SECRET);

export async function createSession(uid) {
  const token = await new SignJWT({ uid }).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('12h').sign(key());
  (await cookies()).set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 12 });
}
export async function clearSession() { (await cookies()).delete(COOKIE); }
export async function currentUser() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key());
    const me = (await sql`SELECT id, username, name, role, position, active, must_change, funcs, clevel, c_staff FROM users WHERE id = ${payload.uid}`)[0];
    if (!me?.active) return null;
    if (me.clevel) {
      // C Level: what HR's staff record allows right now (switching it off takes effect at once)
      const s = (await sql`SELECT * FROM staff WHERE staff_no = ${me.c_staff}`)[0];
      if (!cOn(s) || !cAppsOf(s).includes('hr')) return null;
      me.c = { approve: !!s.c_approve, edit: !!s.c_edit };
    }
    me.perms = permsOf(me);
    return me;
  } catch { return null; }
}
