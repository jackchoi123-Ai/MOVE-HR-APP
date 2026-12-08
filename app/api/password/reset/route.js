import bcrypt from 'bcryptjs';
import { sql } from '@/lib/db';
import { hashToken } from '@/lib/mail';

// Set a new password with a one-time link from the reset email.
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const token = String(b.token || '');
  const pw = String(b.password || '');
  if (pw.length < 6) return Response.json({ error: 'too_short' }, { status: 400 });
  if (!/^[0-9a-f]{64}$/.test(token)) return Response.json({ error: 'invalid_link' }, { status: 400 });
  const r = (await sql`SELECT r.id, r.user_id FROM password_resets r JOIN users u ON u.id = r.user_id
    WHERE r.token_hash = ${await hashToken(token)} AND r.used_at IS NULL AND r.expires_at > now() AND u.active`)[0];
  if (!r) return Response.json({ error: 'invalid_link' }, { status: 400 });
  const hash = await bcrypt.hash(pw, 10);
  await sql.transaction([
    sql`UPDATE users SET password_hash = ${hash}, must_change = false WHERE id = ${r.user_id}`,
    sql`DELETE FROM login_fails WHERE ukey = (SELECT lower(username) FROM users WHERE id = ${r.user_id})`,
    sql`UPDATE password_resets SET used_at = now() WHERE user_id = ${r.user_id} AND used_at IS NULL`,
    sql`INSERT INTO audit (who, action, detail) VALUES ('system', 'password_reset_by_email', ${'user #' + r.user_id})`,
  ]);
  return Response.json({ ok: true });
}
