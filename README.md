# MOVE HR System

HR department web app for Move Industrial Technology Sdn Bhd. Same stack and look as MOVE-ACCOUNTING-APP, MOVE-SALES-APP and
MOVE-PRODUCTION-APP (Next.js API routes + one static page, Neon Postgres, Vercel `sin1`). English with a 中文 switch, dark mode.

Only the HR department signs in. Staff do not log in — HR records their leave and attendance for them.

## Modules

- **Staff records** — personal, employment, salary, bank and statutory details (EPF / SOCSO / tax no.). Staff accounts created in the
  Accounting, Sales and Production apps arrive here with **Sync** (name, job title, phone, email, active flag); everything else is kept in HR.
- **Leave** — annual, sick, hospitalisation, maternity, paternity, unpaid, compassionate, replacement. HR Executives record leave as pending;
  HR HOD / Master Admin approve or reject. Entitlements follow the Employment Act 1955 minimums by years of service (annual leave prorated
  in the joining year, per-person override). Working days skip rest days and the public holidays entered in Settings.
- **Attendance** — daily sheet (in / out, status, OT on normal day / rest day / public holiday), month summary, paste-import from the
  fingerprint or face device export. Status fills itself from approved leave, rest days, public holidays and the late rule.
- **Payroll** — monthly run: proration for joiners / leavers, OT from attendance, unpaid leave from approved leave, manual bonus and other
  items per payslip; EPF, SOCSO, EIS and PCB (`lib/payroll.js`). HOD locks the run (read-only in the database); only Master Admin can unlock.
  Payslip print (A4), Excel, bank list.
- **Users / Admin Panel**, **Settings** (company, working time, OT rates, rest days, public holidays), **Audit trail**.

Levels (`lib/perms.js`): Master Admin · HOD · Manager · Supervisor · Executive · Assistant · Intern. Master Admin opens any level;
a HOD sees **Users**, opens the levels below HOD and ticks each person's functions (staff records, salary & bank, record / approve
leave, attendance, prepare / lock payroll, settings, audit, sync). Levels below HOD do not see Users. Every HR login needs a Staff ID
registered in Staff records.

Staff IDs: `MIT-<C|M|B|I|T><running no.>` on one company-wide sequence; freelancers get `MIT-F0001 …` on their own sequence,
are left out of the headcount and are paid through payroll with nothing deducted (no EPF, SOCSO, EIS or PCB).

## Links to the other MOVE apps

| Endpoint | Who reads it | Key |
| --- | --- | --- |
| other apps' `/api/staff-feed` | this app (Sync) | `HR_LINK_KEY` (same value in all four projects) |
| `/api/payroll-feed` | Accounting app — locked months, totals and per-department split for the salary journal | `HR_LINK_KEY` |
| `/api/system-map` | Management App "Overall System Management" | `SYSTEM_MAP_KEY` |

Env: `DATABASE_URL` (Neon, database `move_hr`), `AUTH_SECRET`, `HR_LINK_KEY`, `SYSTEM_MAP_KEY`, optional `ACCOUNTING_APP_URL`, `SALES_APP_URL`, `PRODUCTION_APP_URL`.

## Statutory notes

Rates as coded: EPF 11% employee, 13% (≤ RM5,000) / 12% employer, 0% / 4% at 60+, 2% / 2% foreign workers, Third Schedule bands, on wages
excluding overtime. SOCSO 0.5% / 1.75% (employment injury only, 1.25%, at 60+ and for foreign workers) and EIS 0.2% / 0.2% on RM100 band
mid-points up to RM6,000, on wages including overtime and excluding bonus. PCB by the LHDN computerised method with year-to-date from locked
payslips. Check the first real run against the KWSP / PERKESO tables and the LHDN e-PCB calculator, and update `lib/payroll.js` when rates change.

Next: Accounting button to post the salary journal from `/api/payroll-feed`; KWSP / PERKESO / LHDN upload files (Form A, Borang 8A, CP39);
EA form at year end; leave carry-forward.
