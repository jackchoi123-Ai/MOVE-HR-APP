import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export const dynamic = 'force-dynamic';

// Public health check: names of settings only (never values) + whether the database answers.
export async function GET() {
  let bindingNames = [];
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    bindingNames = Object.keys(getCloudflareContext().env || {}).sort();
  } catch {}
  let database;
  try {
    const rows = await sql`SELECT count(*)::int AS n FROM information_schema.tables WHERE table_schema = 'public'`;
    database = { ok: true, tables: rows[0].n };
  } catch (e) {
    database = { ok: false, error: String(e?.message || e).replace(/postgres(ql)?:\/\/\S+/g, 'postgres://***').slice(0, 300) };
  }
  return NextResponse.json({ bindingNames, database }, { headers: { 'cache-control': 'no-store' } });
}
