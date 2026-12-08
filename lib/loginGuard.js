// Sign-in limit: 3 wrong tries on one account within 15 minutes pauses that account's sign-in
// for 15 minutes. One network (shared office IP) gets 10 wrong tries. Only a hash of the IP is kept.
import { createHash } from 'crypto';
import { sql } from '@/lib/db';

const PER_USER = 3, PER_IP = 10;
const ipOf = req => (req.headers.get('cf-connecting-ip') || (req.headers.get('x-forwarded-for') || '').split(',')[0] || '').trim();
const hash = s => (s ? createHash('sha256').update(s).digest('hex').slice(0, 32) : '');

export function guardKeys(req, username) {
  return { u: String(username || '').trim().toLowerCase().slice(0, 200), ip: hash(ipOf(req)) };
}
export async function isBlocked({ u, ip }) {
  const r = (await sql`SELECT count(*) FILTER (WHERE ukey = ${u})::int AS u, count(*) FILTER (WHERE ${ip} <> '' AND ip = ${ip})::int AS i
                       FROM login_fails WHERE at > now() - interval '15 minutes'`)[0];
  return r.u >= PER_USER || r.i >= PER_IP;
}
export async function recordFail({ u, ip }) {
  await sql`INSERT INTO login_fails (ukey, ip) VALUES (${u}, ${ip})`;
  await sql`DELETE FROM login_fails WHERE at < now() - interval '1 day'`;
}
export async function clearFails({ u }) {
  await sql`DELETE FROM login_fails WHERE ukey = ${u}`;
}
