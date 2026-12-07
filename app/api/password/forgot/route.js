import { after } from 'next/server';
import { sql } from '@/lib/db';
import { hashToken, looksLikeEmail, newToken, resetEmail, sendMail } from '@/lib/mail';

const MINUTES = 30;

// Ask for a reset link by username or email. Same answer whether or not the
// account exists; at most 3 links per account per hour.
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const id = String(b.identifier || '').trim().toLowerCase();
  const reply = Response.json({ ok: true });
  if (!id) return reply;
  const u = (await sql`SELECT id, name, email, active FROM users WHERE lower(username) = ${id} OR lower(email) = ${id} ORDER BY (lower(username) = ${id}) DESC, active DESC, id LIMIT 1`)[0];
  if (!u || !u.active || !looksLikeEmail(u.email)) return reply;
  const recent = (await sql`SELECT count(*)::int AS n FROM password_resets WHERE user_id = ${u.id} AND created_at > now() - interval '1 hour'`)[0].n;
  if (recent >= 3) return reply;
  const token = newToken();
  await sql`INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (${u.id}, ${await hashToken(token)}, now() + ${MINUTES + ' minutes'}::interval)`;
  const base = (process.env.APP_URL || new URL(req.url).origin).replace(/\/$/, '');
  const mail = resetEmail('MOVE HR System', u.name, `${base}/reset-password?token=${token}`, MINUTES);
  after(() => sendMail({ to: u.email, ...mail }));
  return reply;
}
