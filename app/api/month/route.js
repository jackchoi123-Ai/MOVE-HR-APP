import { sql } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { dd, n, hm, slipOut } from '@/lib/fmt';

// Attendance rows and the payroll run for one month: /api/month?m=YYYY-MM
export const dynamic = 'force-dynamic';

export async function GET(req) {
  const me = await currentUser();
  if (!me) return Response.json({ error: 'session' }, { status: 401 });
  const m = new URL(req.url).searchParams.get('m') || '';
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(m)) return Response.json({ error: 't_baddate' }, { status: 400 });
  const start = m + '-01';
  const [att, run] = await Promise.all([
    sql`SELECT * FROM attendance WHERE adate >= ${start}::date AND adate < (${start}::date + interval '1 month') ORDER BY adate, staff_id`,
    sql`SELECT * FROM payroll_runs WHERE month = ${m}`,
  ]);
  const r = run[0];
  const slips = r ? await sql`SELECT * FROM payslips WHERE run_id = ${r.id} ORDER BY (snap->>'no')` : [];
  return Response.json({
    month: m,
    att: att.map(a => ({ id: a.id, sid: a.staff_id, date: dd(a.adate), in: hm(a.time_in), out: hm(a.time_out), status: a.status,
      otN: n(a.ot_normal), otR: n(a.ot_rest), otP: n(a.ot_ph), note: a.note, by: a.updated_by })),
    run: r ? { id: r.id, month: r.month, status: r.status, by: r.created_by, lockedBy: r.locked_by } : null,
    slips: slips.map(slipOut),
  });
}
