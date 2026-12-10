import { timingSafeEqual } from 'crypto';
import bcrypt from 'bcryptjs';
import { sql } from '@/lib/db';
import { APPS, linkKey } from '@/lib/links';
import { cFind, cAppsOf, cOn } from '@/lib/clevel';
import { isBlocked, recordFail, clearFails } from '@/lib/loginGuard';

// C Level sign-in for the other MOVE systems. Their password lives only here.
// Auth: header x-link-key = that system's link key (same as /api/staff-no).
//   POST { app, op: 'login', id, password }           id = Staff ID or email
//     → { staffId, name, nickname, email, position, approve, edit }
//     → 401 { error: 'badLogin' } · 403 { error: 'noAccess' } (no access to that system / resigned / switched off) · 429 { error: 'tooMany' }
//   POST { app, op: 'password', id, password, newPassword }   → { ok } · 401 badLogin · 400 t_pwshort / t_samepw
//   POST { app, op: 'check', id, password }           → same as login; used when a C Level person confirms an approval with their password
export const dynamic = 'force-dynamic';
function keyOk(req, app) {
  const want = linkKey(app) || '', got = req.headers.get('x-link-key') || '';
  return !!want && got.length === want.length && timingSafeEqual(Buffer.from(got), Buffer.from(want));
}
const out = (j, status = 200) => Response.json(j, { status });

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const app = APPS.find(a => a.key === b.app);
  if (!app || !keyOk(req, app)) return out({ error: 'key' }, 401);
  const id = String(b.id || '').trim().slice(0, 200), pw = String(b.password || '');
  if (!id || !pw) return out({ error: 'badLogin' }, 400);
  // 3 wrong tries in 15 minutes pauses this person's C Level sign-in everywhere (the calling system counts its own too)
  const g = { u: 'c:' + id.toLowerCase(), ip: '' };
  if (await isBlocked(g)) return out({ error: 'tooMany' }, 429);
  const s = await cFind(sql, id);
  if (!s || !(await bcrypt.compare(pw, s.password_hash))) {
    await recordFail(g);
    if (s) await sql`INSERT INTO audit (who, action, detail) VALUES (${s.staff_no}, 'C Level sign-in failed', ${app.key + ' · wrong password'})`;
    return out({ error: (await isBlocked(g)) ? 'tooMany' : 'badLogin' }, 401);
  }
  await clearFails(g);
  if (!s.uactive || !cOn(s) || !cAppsOf(s).includes(app.key)) return out({ error: 'noAccess' }, 403);

  if (b.op === 'password') {
    const np = String(b.newPassword || '');
    if (np.length < 6) return out({ error: 't_pwshort' }, 400);
    if (np === pw) return out({ error: 't_samepw' }, 400);
    await sql`UPDATE users SET password_hash = ${await bcrypt.hash(np, 10)}, must_change = false WHERE id = ${s.uid}`;
    await sql`INSERT INTO audit (who, action, detail) VALUES (${s.staff_no}, 'C Level changed own password', ${'from ' + app.key})`;
    return out({ ok: true });
  }
  if (b.op === 'login') await sql`INSERT INTO audit (who, action, detail) VALUES (${s.staff_no}, 'C Level signed in', ${app.key})`;
  return out({ staffId: s.staff_no, name: s.name, nickname: s.nickname || null, email: s.email || null, position: s.position || null,
    approve: !!s.c_approve, edit: !!s.c_edit });
}
