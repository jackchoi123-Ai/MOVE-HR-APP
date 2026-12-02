// Starter User Guide / SOP for the MOVE HR System. Loaded once into the guide_sections table; after that
// Master Admin and HOD edit it in the app (User Guide button). Each entry: en: [title, body], zh: [title, body].
export const GUIDE = [
  { en: ['Getting started', `The HR System is used by the HR department only. Staff do not log in here — HR records their details, leave and attendance for them.
1. Sign in with the username and password your HOD or Master Admin gave you.
2. The first time, you are asked to set your own password.
3. Switch English / 中文 and light / dark mode at the top right.
4. You only see the pages your HOD switched on for you (for example Staff, Leave, Attendance, Payroll).
> Every person in MOVE must be registered in Staff records first. Their Staff ID is what every other MOVE system asks for when an account is opened.`],
    zh: ['开始使用', `人事管理系统只给 HR 部门使用。员工本人不登录，资料、请假和考勤由 HR 代为登记。
1. 用 HOD 或 Master Admin 给你的用户名和密码登录。
2. 第一次登录会要求你设置自己的密码。
3. 右上角可以切换 English / 中文 和浅色 / 深色。
4. 你只会看到 HOD 为你开启的页面（例如员工档案、请假、考勤、薪资）。
> MOVE 的每一个人都必须先在员工档案登记。其他 MOVE 系统开账号时都要填这个 Staff ID。`] },
  { en: ['Register a new staff member (get a Staff ID)', `1. Open **Staff** and press **Add staff**.
2. Choose the staff type: C founding team · M management · B staff · I part-time · T commission-only / trial · F freelance.
3. Fill in the full name (as on IC / passport), the nickname (what every MOVE system prints on quotations, invoices and reports, next to the Staff ID), department, job title, join date, IC / passport, phone and email.
4. HOD or Master Admin fills in basic salary, allowance and bank account (other levels cannot see or change pay details).
5. Fill in EPF, SOCSO and income-tax numbers, tax status and number of children (used for PCB).
6. Press **Save**. The system issues the Staff ID, e.g. MIT-B0006. Freelancers get their own series, e.g. MIT-F0001, which is not counted in the company running number or headcount.
7. Give the Staff ID to the person's department HOD so they can open their accounts in the other MOVE systems.
> Changing the type letter later keeps the running number (B → M), except moving into or out of F, which issues a new number.`],
    zh: ['登记新员工（取得 Staff ID）', `1. 打开 **员工档案**，按 **新增员工**。
2. 选择员工类别：C 创始团队 · M 管理层 · B 员工 · I 兼职 · T 只拿佣金 / 试用 · F 自由职业。
3. 填写全名（与身份证 / 护照相同）、昵称（所有 MOVE 系统的报价单、发票和报表都只显示 Staff ID 和昵称）、部门、职位、入职日期、身份证 / 护照、电话和电邮。
4. 底薪、津贴和银行户口由 HOD 或 Master Admin 填写（其他等级看不到也改不了薪资资料）。
5. 填写 EPF、SOCSO、所得税号码、报税身份和孩子人数（计算 PCB 用）。
6. 按 **保存**，系统会发出 Staff ID，例如 MIT-B0006。自由职业是独立系列，例如 MIT-F0001，不占公司流水号，也不计入人数。
7. 把 Staff ID 交给这个人的部门 HOD，他们才能在其他 MOVE 系统开账号。
> 之后改类别字母会保留流水号（B → M）；改成 F 或从 F 改回来会换一个新号码。`] },
  { en: ['Sync with the other MOVE apps', `1. On **Staff**, press **Sync from other MOVE apps**.
2. Accounts opened in Sales, Production, Accounting, After Sales and the Management App are matched to their Staff ID.
3. Name, job title, phone and email come from those apps; everything else stays as HR keeps it.
4. Accounts whose person is not registered in HR are listed in the result — register them in Staff records, then sync again.`],
    zh: ['与其他 MOVE 系统同步', `1. 在 **员工档案** 按 **从其他 MOVE 系统同步**。
2. 在销售、生产、会计、售后和管理 App 开的账号会按 Staff ID 对上员工档案。
3. 姓名、职位、电话和电邮以那些系统为准；其他资料以 HR 为准。
4. 结果里会列出还没在 HR 登记的账号 —— 先在员工档案登记，再同步一次。`] },
  { en: ['Record leave', `1. Open **Leave** → **Record leave**.
2. Choose the person, leave type, dates and number of days (tick **Half day** for half a day). Working days skip rest days and public holidays.
3. The form shows how many days are left for that leave type this year.
4. Press **Save**. Leave recorded by an Executive / Assistant waits as **Pending** until someone with *Approve leave* approves or rejects it.
5. Approvers see pending leave on the Dashboard and can approve or reject there.
6. To undo leave, press **Cancel leave** on its row.
> Unpaid leave that is approved is deducted automatically in that month's payroll.`],
    zh: ['登记请假', `1. 打开 **请假** → **登记请假**。
2. 选择员工、假期类型、日期和天数（半天请勾 **半天**）。工作日会自动跳过休息日和公共假期。
3. 表格会显示这个人今年该类假期还剩几天。
4. 按 **保存**。Executive / Assistant 登记的请假是 **待批**，由有「批准请假」功能的人批准或拒绝。
5. 审批人可以在总览页直接批准或拒绝。
6. 要撤回请假，在那一行按 **取消请假**。
> 已批准的无薪假会自动在当月薪资里扣除。`] },
  { en: ['Attendance', `## Daily sheet
1. Open **Attendance** → **Daily sheet** and choose the date.
2. Status fills itself: approved leave → On leave, rest day, public holiday, and Late when the clock-in is after the start time plus the grace minutes.
3. Enter clock-in / clock-out and overtime hours (normal day, rest day, public holiday), then press **Save sheet**.
## Import from the device
1. Export from the fingerprint / face device or Excel: Staff ID · Date · In · Out · (OT hours).
2. Paste into **Attendance** → **Import**, press **Preview**, check, then **Import**.
> Once a month's payroll is locked, its attendance is read-only.`],
    zh: ['考勤', `## 每日考勤
1. 打开 **考勤** → **每日考勤**，选择日期。
2. 状态会自动带出：已批准的请假 → 请假、休息日、公共假期，上班时间超过规定时间加宽限分钟算迟到。
3. 填写上下班时间和加班时数（平日、休息日、公共假期），按 **保存考勤**。
## 从打卡机导入
1. 从打卡机或 Excel 导出：员工编号 · 日期 · 上班 · 下班 ·（加班时数）。
2. 贴到 **考勤** → **导入**，按 **预览** 检查，再按 **导入**。
> 当月薪资锁定后，考勤只能查看。`] },
  { en: ['Monthly payroll', `1. Open **Payroll**, choose the month and press **Calculate payroll**.
2. Everyone employed that month with a basic salary is included; joiners and leavers are prorated, overtime comes from attendance and approved unpaid leave is deducted. Freelancers are always listed and paid with nothing deducted.
3. EPF, SOCSO, EIS and PCB are worked out automatically.
4. Press **Edit** on a line to add bonus / commission, another addition or deduction, or change unpaid days. These items stay when you recalculate.
5. After changing attendance, leave or salaries, press **Recalculate**.
6. Check the totals, then the HOD (or whoever has *Lock payroll*) presses **Lock & approve**. Locked payslips can no longer change; only Master Admin can unlock.
7. Print payslips, download Excel and the **Bank list** for the transfer.
8. The Accounting System picks up the locked month and books the salary journal.
> Before paying the first real month, check the figures once against the KWSP / PERKESO tables and the LHDN e-PCB calculator.`],
    zh: ['每月薪资', `1. 打开 **薪资**，选择月份，按 **计算薪资**。
2. 当月在职、已设底薪的员工都会列入；当月入职或离职按天数比例计算，加班费来自考勤，已批准的无薪假会扣除。自由职业者一定会列出，不扣任何法定缴款。
3. EPF、SOCSO、EIS 和 PCB 自动计算。
4. 在那一行按 **编辑** 可加花红 / 佣金、其他加项或扣项、修改无薪假天数；重新计算时这些项目会保留。
5. 修改考勤、请假或底薪后，按 **重新计算**。
6. 核对总数后，由 HOD（或有「锁定薪资」功能的人）按 **锁定并批准**。锁定后工资单不能再改，只有 Master Admin 可以解锁。
7. 打印工资单、下载 Excel 和 **银行转账名单** 去转账。
8. 会计系统会读取已锁定的月份并生成薪资分录。
> 第一次正式发薪前，请用 KWSP / PERKESO 表格和 LHDN e-PCB 计算器核对一次。`] },
  { en: ['Users and functions (HOD / Master Admin)', `1. Open **Users** (Master Admin: **Admin Panel**) → **New HR user**.
2. Choose the person's Staff ID — they must be registered in Staff records first.
3. Choose the level: HOD · Manager · Supervisor · Executive · Assistant · Intern. A HOD can only open levels below HOD.
4. Tick the functions this person may use (the level's usual set is filled in for you).
5. Set a first password; the person changes it at first sign-in.
6. Use **Edit** to change level or functions, or to disable the account; **Set password** to reset it.
> Only Master Admin and HOD see Users. Everyone below HOD works with the functions ticked for them.`],
    zh: ['用户与功能（HOD / Master Admin）', `1. 打开 **用户**（Master Admin 是 **管理后台**）→ **新增 HR 用户**。
2. 选择这个人的 Staff ID —— 必须先在员工档案登记。
3. 选择等级：HOD · Manager · Supervisor · Executive · Assistant · Intern。HOD 只能开比自己低的等级。
4. 勾选这个人可以使用的功能（会先自动带出该等级的常用功能）。
5. 设置初始密码，对方第一次登录时会自己修改。
6. 用 **编辑** 修改等级、功能或停用账号；用 **设置密码** 重设密码。
> 只有 Master Admin 和 HOD 看得到「用户」。HOD 以下只能使用为他们勾选的功能。`] },
  { en: ['Settings and records to keep up to date', `- **Settings**: company details and employer numbers (EPF, SOCSO, LHDN), working hours, late grace minutes, OT rates and rest days.
- Add each year's national and Negeri Sembilan public holidays in Settings — attendance and leave counting use them.
- The Dashboard lists staff with missing IC, bank account, EPF number or basic salary — complete them before payroll.
- **Audit trail** shows who changed what and when.`],
    zh: ['设置与需要保持更新的资料', `- **设置**：公司资料和雇主号码（EPF、SOCSO、LHDN）、工作时间、迟到宽限分钟、加班倍数和休息日。
- 每年在设置里加入全国和森美兰州的公共假期 —— 考勤和请假天数都会用到。
- 总览页会列出缺身份证、银行户口、EPF 号码或底薪的员工 —— 发薪前补齐。
- **审计记录** 记录谁在什么时候改了什么。`] },
];
