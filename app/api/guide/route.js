import { sql } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { GUIDE } from '@/lib/guideDefaults';

// User Guide / SOP (shared module, same file in every MOVE webapp).
// Everyone signed in reads it; Master Admin and HOD edit, add, reorder and delete sections.
// The table is created on first use and filled once with this app's starter SOP (lib/guideDefaults.js).
export const dynamic = 'force-dynamic';
let ready = false;
async function ensure() {
  if (ready) return;
  await sql`CREATE TABLE IF NOT EXISTS guide_sections (
    id serial PRIMARY KEY, sort int NOT NULL DEFAULT 0,
    title_en text NOT NULL DEFAULT '', title_zh text NOT NULL DEFAULT '', body_en text NOT NULL DEFAULT '', body_zh text NOT NULL DEFAULT '',
    updated_by text, updated_at timestamptz NOT NULL DEFAULT now())`;
  await sql`CREATE TABLE IF NOT EXISTS guide_meta (k text PRIMARY KEY, v text)`;
  const seeded = await sql`INSERT INTO guide_meta (k, v) VALUES ('seeded', now()::text) ON CONFLICT (k) DO NOTHING RETURNING k`;
  if (seeded[0]) {
    let i = 0;
    for (const s of GUIDE) {
      i += 10;
      await sql`INSERT INTO guide_sections (sort, title_en, title_zh, body_en, body_zh, updated_by)
        VALUES (${i}, ${s.en[0]}, ${s.zh[0]}, ${s.en[1]}, ${s.zh[1]}, 'system')`;
    }
  }
  ready = true;
}
const canEdit = me => !!me && me.active !== false && (me.role === 'MA' || me.role === 'HOD');
const myt = v => (v ? new Date(new Date(v).getTime() + 8 * 36e5).toISOString().slice(0, 16).replace('T', ' ') : null);
async function out(me) {
  const rows = await sql`SELECT * FROM guide_sections ORDER BY sort, id`;
  return { canEdit: canEdit(me), sections: rows.map(r => ({ id: r.id, title_en: r.title_en, title_zh: r.title_zh, body_en: r.body_en, body_zh: r.body_zh,
    updated_by: r.updated_by === 'system' ? null : r.updated_by, updated_at: myt(r.updated_at) })) };
}

export async function GET() {
  const me = await currentUser();
  if (!me) return Response.json({ error: 'session' }, { status: 401 });
  await ensure();
  return Response.json(await out(me));
}

export async function POST(req) {
  const me = await currentUser();
  if (!me) return Response.json({ error: 'session' }, { status: 401 });
  if (!canEdit(me)) return Response.json({ error: 't_denied' }, { status: 403 });
  await ensure();
  const b = await req.json().catch(() => ({}));
  const s = (v, n) => String(v ?? '').slice(0, n);
  const who = me.name || me.username;
  if (b.op === 'save') {
    const t1 = s(b.title_en, 200).trim(), t2 = s(b.title_zh, 200).trim();
    if (!t1 && !t2) return Response.json({ error: 't_missing' }, { status: 400 });
    if (b.id) {
      await sql`UPDATE guide_sections SET title_en = ${t1}, title_zh = ${t2}, body_en = ${s(b.body_en, 30000)}, body_zh = ${s(b.body_zh, 30000)},
        updated_by = ${who}, updated_at = now() WHERE id = ${Number(b.id)}`;
    } else {
      await sql`INSERT INTO guide_sections (sort, title_en, title_zh, body_en, body_zh, updated_by)
        VALUES ((SELECT COALESCE(MAX(sort), 0) + 10 FROM guide_sections), ${t1}, ${t2}, ${s(b.body_en, 30000)}, ${s(b.body_zh, 30000)}, ${who})`;
    }
  } else if (b.op === 'delete') {
    await sql`DELETE FROM guide_sections WHERE id = ${Number(b.id)}`;
  } else if (b.op === 'move') {
    const rows = await sql`SELECT id FROM guide_sections ORDER BY sort, id`;
    const ids = rows.map(r => r.id), i = ids.indexOf(Number(b.id)), j = i + (b.dir < 0 ? -1 : 1);
    if (i >= 0 && j >= 0 && j < ids.length) {
      [ids[i], ids[j]] = [ids[j], ids[i]];
      await sql.transaction(ids.map((id, k) => sql`UPDATE guide_sections SET sort = ${(k + 1) * 10} WHERE id = ${id}`));
    }
  } else return Response.json({ error: 't_denied' }, { status: 400 });
  return Response.json(await out(me));
}
