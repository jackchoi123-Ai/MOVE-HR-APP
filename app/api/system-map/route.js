import { sql } from '@/lib/db';
import { linked } from '@/lib/links';

// Live summary for the MOVE Management App's "Overall System Management" map.
// Counts and totals only — no names, salaries per person, IC or bank details. Protected by SYSTEM_MAP_KEY.
export const dynamic = 'force-dynamic';
const rm = v => 'RM ' + Number(v ?? 0).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export async function GET(req) {
  const key = (process.env.SYSTEM_MAP_KEY || process.env.MOVE_LINK_KEY);
  if (!key || req.headers.get('x-system-key') !== key) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const [users, staff, src, lv, att, run, last, locked] = await Promise.all([
    sql`SELECT role, active, count(*)::int AS c FROM users GROUP BY role, active`,
    sql`SELECT count(*) FILTER (WHERE status <> 'resigned' AND staff_no !~ '^MIT-F')::int AS active, count(*) FILTER (WHERE status = 'probation' AND staff_no !~ '^MIT-F')::int AS probation,
          count(*) FILTER (WHERE status <> 'resigned' AND staff_no ~ '^MIT-F')::int AS freelance,
          count(*) FILTER (WHERE status <> 'resigned' AND basic = 0 AND staff_no !~ '^MIT-[FT]')::int AS nosalary FROM staff WHERE reg_status = 'approved'`,
    sql`SELECT source, count(*)::int AS c FROM staff WHERE status <> 'resigned' AND reg_status = 'approved' GROUP BY source`,
    sql`SELECT count(*) FILTER (WHERE status = 'pending')::int AS pending,
          count(*) FILTER (WHERE status = 'approved' AND (now() AT TIME ZONE 'Asia/Kuala_Lumpur')::date BETWEEN from_date AND to_date)::int AS today FROM leaves`,
    sql`SELECT count(*) FILTER (WHERE status IN ('present', 'late', 'half'))::int AS present, count(*) FILTER (WHERE status = 'late')::int AS late
        FROM attendance WHERE adate = (now() AT TIME ZONE 'Asia/Kuala_Lumpur')::date`,
    sql`SELECT r.month, r.status, coalesce(sum(p.gross), 0) AS gross, count(p.id)::int AS n FROM payroll_runs r LEFT JOIN payslips p ON p.run_id = r.id
        GROUP BY r.id ORDER BY r.month DESC LIMIT 1`,
    sql`SELECT max(at) AS at FROM audit`,
    sql`SELECT count(*)::int AS c FROM payroll_runs WHERE status = 'locked'`,
  ]);
  const roles = {}; let total = 0, active = 0;
  for (const u of users) { total += u.c; if (u.active) { active += u.c; roles[u.role] = (roles[u.role] || 0) + u.c; } }
  const S = Object.fromEntries(src.map(r => [r.source, r.c]));
  const s = staff[0], l = lv[0], a = att[0], r = run[0];
  const on = linked() ? 'ok' : 'off';
  return Response.json({
    app: 'hr', name: '人事管理系统', nameEn: 'HR',
    commit: (process.env.VERCEL_GIT_COMMIT_SHA || process.env.WORKERS_CI_COMMIT_SHA || '').slice(0, 7) || null,
    commitMsg: process.env.VERCEL_GIT_COMMIT_MESSAGE || null,
    lastActivity: last[0]?.at ? new Date(last[0].at).toISOString() : null,
    users: { total, active, roles },
    modules: [
      { key: 'staff', zh: '员工档案', en: 'Staff records', stats: [
        { zh: '在职', en: 'Active', v: s.active }, { zh: '试用期', en: 'Probation', v: s.probation }, { zh: '自由职业（不计入）', en: 'Freelance (not counted)', v: s.freelance },
        { zh: '未设底薪', en: 'No salary set', v: s.nosalary, warn: s.nosalary > 0 } ] },
      { key: 'leave', zh: '请假', en: 'Leave', stats: [
        { zh: '待批', en: 'Pending', v: l.pending, warn: l.pending > 0 }, { zh: '今日请假', en: 'On leave today', v: l.today } ] },
      { key: 'attendance', zh: '考勤', en: 'Attendance', stats: [
        { zh: '今日出勤', en: 'Present today', v: a.present }, { zh: '迟到', en: 'Late', v: a.late, warn: a.late > 0 } ] },
      { key: 'payroll', zh: '薪资', en: 'Payroll', stats: r ? [
        { zh: '月份', en: 'Month', v: r.month }, { zh: '状态', en: 'Status', v: r.status === 'locked' ? 'LOCKED' : 'DRAFT' },
        { zh: '人数', en: 'Payslips', v: r.n }, { zh: '总薪', en: 'Gross', v: rm(r.gross) } ] : [{ zh: '月份', en: 'Month', v: '—' }] },
    ],
    links: [
      { from: 'accounting', to: 'hr', zh: '会计系统用户 → 员工档案', en: 'Accounting users → staff records', state: on, lines: S.accounting || 0 },
      { from: 'sales', to: 'hr', zh: '销售系统用户 → 员工档案', en: 'Sales users → staff records', state: on, lines: S.sales || 0 },
      { from: 'production', to: 'hr', zh: '生产系统用户 → 员工档案', en: 'Production users → staff records', state: on, lines: S.production || 0 },
      { from: 'hr', to: 'accounting', zh: '已锁定薪资 → 薪资分录', en: 'Locked payroll → salary journal', state: on, lines: locked[0].c },
    ],
  });
}
