import { timingSafeEqual } from 'crypto';
import { sql } from '@/lib/db';
import { dd } from '@/lib/fmt';

// Read-only payroll summary for the MOVE Accounting System (locked runs only — no names, IC or bank details).
// Auth: header x-link-key must equal HR_LINK_KEY.
//   GET /api/payroll-feed              locked months with totals
//   GET /api/payroll-feed?month=YYYY-MM staff totals, per-department split and freelance fees for one locked month, ready for a salary journal
export const dynamic = 'force-dynamic';
function keyOk(req) {
  const want = (process.env.HR_LINK_KEY || process.env.MOVE_LINK_KEY) || '', got = req.headers.get('x-link-key') || '';
  return !!want && got.length === want.length && timingSafeEqual(Buffer.from(got), Buffer.from(want));
}
const T = `coalesce(sum(gross),0) AS gross, coalesce(sum(epf_ee),0) AS epf_ee, coalesce(sum(epf_er),0) AS epf_er, coalesce(sum(socso_ee),0) AS socso_ee,
  coalesce(sum(socso_er),0) AS socso_er, coalesce(sum(eis_ee),0) AS eis_ee, coalesce(sum(eis_er),0) AS eis_er, coalesce(sum(pcb),0) AS pcb,
  coalesce(sum(net),0) AS net, coalesce(sum(other_ded),0) AS other_ded, count(*)::int AS headcount`;
const num = r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, k === 'dept' || k === 'month' ? v : Number(v)]));

export async function GET(req) {
  if (!keyOk(req)) return Response.json({ error: 'key' }, { status: 401 });
  const m = new URL(req.url).searchParams.get('month');
  if (!m) {
    const rows = await sql.query(`SELECT r.month, r.locked_at, ${T} FROM payroll_runs r JOIN payslips p ON p.run_id = r.id WHERE r.status = 'locked' GROUP BY r.id ORDER BY r.month DESC LIMIT 36`);
    return Response.json({ system: 'MOVE HR', months: rows.map(r => ({ ...num(r), lockedAt: dd(r.locked_at) })) });
  }
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(m)) return Response.json({ error: 'month' }, { status: 400 });
  const run = (await sql`SELECT id, status FROM payroll_runs WHERE month = ${m}`)[0];
  if (!run || run.status !== 'locked') return Response.json({ error: 'not_locked' }, { status: 404 });
  // staff (salaries with EPF / SOCSO / EIS / PCB) and freelancers (fees, nothing deducted) are reported apart
  const [tot, byDept, free] = await Promise.all([
    sql.query(`SELECT ${T} FROM payslips WHERE run_id = $1 AND snap->>'no' !~ '^MIT-F'`, [run.id]),
    sql.query(`SELECT snap->>'dept' AS dept, ${T} FROM payslips WHERE run_id = $1 AND snap->>'no' !~ '^MIT-F' GROUP BY 1 ORDER BY 1`, [run.id]),
    sql.query(`SELECT ${T} FROM payslips WHERE run_id = $1 AND snap->>'no' ~ '^MIT-F'`, [run.id]),
  ]);
  // employer cost = gross + employer EPF / SOCSO / EIS; payable to staff = net; payable to agencies = EE + ER contributions + PCB
  return Response.json({ system: 'MOVE HR', month: m, totals: num(tot[0]), departments: byDept.map(num), freelance: num(free[0]) });
}
