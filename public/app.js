{
/* ---------- i18n (UI; payslip prints and Excel exports are English) ---------- */
const I={
en:{appName:'HR System',username:'Username / Staff ID / Email',password:'Password',signIn:'Sign in',badLogin:'Wrong username or password',tooMany:'Too many wrong tries. Sign-in for this account is paused for 15 minutes — or use Forgot password.',disabledAcc:'This account is disabled',logout:'Sign out',myPw:'My password',oldPw:'Current password',newPw:'New password (min 6)',
mustChangeT:'Please set your own password',mustChangeHint:'Your password was set by an administrator. Choose a new one to continue.',mustChange:'Please change your password first',
save:'Save',total:'Total',pushBtn:'Sync to other MOVE apps',pushHint:'Send this person\'s Staff ID, full name, nickname, job title, phone and email to their accounts in Sales, Production, Accounting, After Sales and the Management App',pushDone:'Sent to',pushNone:'This person has no accounts in the other MOVE apps yet',src_management:'Management App',src_aftersales:'After Sales',fullName:'Full name (as on IC / passport)',nick:'Nickname (printed on quotations, invoices, reports)',noNick:'no nickname',t_nick:'Enter a nickname — it is what the other MOVE systems print on documents',cancel:'Cancel',close:'Close',edit:'Edit',view:'View',print:'Print',excel:'Excel',search:'Search name or staff no…',all:'All',loading:'Loading…',noRows:'Nothing here yet',delAsk:'Press again to confirm',
t_dash:'Dashboard',t_staff:'Staff',t_leave:'Leave',t_att:'Attendance',t_pay:'Payroll',t_users:'Users',t_admin:'Admin Panel',t_set:'Settings',t_audit:'Audit trail',
lv_MA:'Master Admin',lv_HOD:'HOD',lv_MANAGER:'Manager',lv_SUPERVISOR:'Supervisor',lv_EXECUTIVE:'Executive',lv_ASSISTANT:'Assistant',lv_INTERN:'Intern',lv_EXEC:'Executive',funcs:'Functions',fn_staff:'Staff records',fn_pay_edit:'Salary & bank details',fn_leave:'Record leave',fn_leave_ok:'Approve leave',fn_att:'Attendance',fn_pay:'Prepare payroll',fn_pay_lock:'Lock payroll',fn_settings:'Settings',fn_audit:'Audit trail',fn_sync:'Sync with other apps',fn_users:'Users',funcsHint:'Tick what this person can use. Changing the level fills in that level\'s usual set.',hodAll:'HOD has every function plus Users.',k_F:'F · Freelance (own numbering, not counted, paid without EPF / SOCSO / EIS / PCB)',ty_freelance:'Freelance',sidUser:'Staff ID (issued in Staff records) *',sidUserHint:'Every user must first be registered as staff here.',t_sidneed:'Enter the Staff ID — register the person in Staff records first',t_sidunknown:'This Staff ID is not registered in HR',t_sidresigned:'This person has resigned',t_sidused:'This Staff ID already has an HR login',k_freelance:'Freelance (not counted)',
k_active:'Active staff',k_onleave:'On leave today',k_pending:'Leave waiting for approval',k_payroll:'Latest payroll (net)',k_probation:'On probation',
pend:'Leave waiting for approval',none:'Nothing waiting',upcoming:'Leave in the next 14 days',todo:'Records to complete',todoHint:'Staff without these cannot be paid correctly.',
noSalary:'no basic salary',noIc:'no IC / passport',noBank:'no bank account',noEpf:'no EPF no.',probEnd:'Probation ending (confirm date within 30 days)',
s_list:'Staff list',addStaff:'Add staff',sync:'Sync from other MOVE apps',syncing:'Syncing…',syncRes:'{app}: {u} linked',syncUnreg:'{n} not registered in HR: {who}',src_management:'Management',syncErr:'{app}: not reachable',notLinked:'Not linked to the other MOVE apps yet (HR_LINK_KEY)',
staffNo:'Staff no.',name:'Name',dept:'Department',pos:'Job title',join:'Join date',src:'Source',status:'Status',
st_probation:'Probation',st_active:'Active',st_resigned:'Resigned',src_manual:'Added in HR',src_accounting:'Accounting',src_sales:'Sales',src_production:'Production',src_aftersales:'After Sales',kind:'Staff type',k_C:'C · Founding team',k_M:'M · Management',k_B:'B · Staff',k_I:'I · Part-time',k_T:'T · Commission-only / trial (no basic)',noAuto:'Leave blank for the next MIT number',
srcOff:'Account disabled in {app}',syncNote:'Name, job title, phone and email come from the {app} app and are refreshed on every sync. Everything else is kept here.',
secPersonal:'Personal',secJob:'Employment',secPay:'Salary, bank & statutory',secLeave:'Leave this year',
ic:'IC / passport no.',dob:'Date of birth',gender:'Gender',g_M:'Male',g_F:'Female',nat:'Citizenship',nat_MY:'Malaysian',nat_PR:'Permanent resident',nat_FW:'Foreign worker',
marital:'Tax status (PCB)',mar_single:'Single',mar_married_nw:'Married, spouse not working',mar_married_w:'Married, spouse working',children:'Children (for tax relief)',
phone:'Phone',email:'Email',address:'Address',emergency:'Emergency contact',reportsTo:'Reports to',empType:'Employment type',ty_perm:'Permanent',ty_contract:'Contract',ty_part:'Part time',ty_intern:'Intern',
confirm:'Confirmation date',endDate:'Last working day',basic:'Basic salary (RM)',allowance:'Fixed allowance (RM)',bank:'Bank',acc:'Bank account no.',epf:'EPF no.',socso:'SOCSO no.',tax:'Income tax no.',
alOverride:'Annual leave days (blank = Employment Act minimum)',notes:'Notes',payLocked:'Only HR HOD or Master Admin can change salary and bank details.',
type:'Type',from:'From',to:'To',days:'Days',reason:'Reason',by:'Recorded by',decided:'Decided by',approve:'Approve',reject:'Reject',cancelL:'Cancel leave',newLeave:'Record leave',
lst_pending:'Pending',lst_approved:'Approved',lst_rejected:'Rejected',lst_cancelled:'Cancelled',directOk:'Approve now (you are an approver)',
lt_AL:'Annual',lt_SL:'Sick',lt_HL:'Hospitalisation',lt_ML:'Maternity',lt_PL:'Paternity',lt_UL:'Unpaid',lt_CL:'Compassionate',lt_RL:'Replacement',
s_records:'Leave records',s_bal:'Balances',entitled:'Entitled',taken:'Taken',left:'Left',year:'Year',halfDay:'Half day',workDays:'{n} working days (rest days and public holidays skipped)',
balWarn:'Only {n} days of {t} left this year',eaNote:'Employment Act 1955 minimums by completed years of service (<2 / 2–5 / 5+): annual 8 / 12 / 16, sick 14 / 18 / 22, hospitalisation 60; maternity 98, paternity 7. Annual leave is prorated in the year a person joins.',
s_day:'Daily sheet',s_month:'Month summary',s_import:'Import',date:'Date',in:'In',out:'Out',otN:'OT normal',otR:'OT rest day',otP:'OT public hol.',note:'Note',saveDay:'Save sheet',
at_present:'Present',at_late:'Late',at_absent:'Absent',at_half:'Half day',at_leave:'On leave',at_off:'Rest day',at_ph:'Public holiday',
holiday:'Public holiday: {n}',restDay:'Rest day',lockedMonth:'Payroll for this month is locked — attendance is read-only',autoNote:'Status fills itself from approved leave, rest days, public holidays and the clock-in time (late after {t} + {g} min). Change it if needed.',
impHint:'Copy from the fingerprint / face device export or Excel and paste below. Columns: Staff no. · Date (YYYY-MM-DD or DD/MM/YYYY) · In (HH:MM) · Out (HH:MM) · optional OT hours. Existing rows for the same person and day are replaced.',
preview:'Preview',importN:'Import {n} rows',badRows:'{n} rows skipped (unknown staff no. or date)',
month:'Month',calc:'Calculate payroll',recalc:'Recalculate',lock:'Lock & approve',unlock:'Unlock',st_draft:'Draft',st_locked:'Locked',noRun:'No payroll for this month yet.',
calcHint:'Calculate takes everyone employed in the month with a basic salary (freelancers are always listed: enter their fee or commission on their line — nothing is deducted for EPF, SOCSO, EIS or PCB), prorates joiners and leavers, adds overtime from attendance and deducts approved unpaid leave. Recalculate after changing attendance, leave or salaries; manual items on each payslip are kept.',
gross:'Gross',net:'Net pay',epfEe:'EPF (EE)',epfEr:'EPF (ER)',socsoEe:'SOCSO (EE)',socsoEr:'SOCSO (ER)',eisEe:'EIS (EE)',eisEr:'EIS (ER)',pcb:'PCB',
slip:'Payslip',slips:'Payslips',editSlip:'Adjust payslip',bonus:'Bonus / commission',otherAdd:'Other addition',otherDed:'Other deduction',label:'Label',unpaidDays:'Unpaid leave days (blank = from leave records)',
otPay:'Overtime',unpaid:'Unpaid leave',earn:'Earnings',ded:'Deductions',erc:'Employer contributions',prorated:'Prorated {d} of {m} days',
agencies:'Payable to agencies',toStaff:'Payable to staff (bank)',costTot:'Total employer cost',bankList:'Bank list',printAll:'Print all payslips',
missing:'Skipped (no basic salary): {n}',lockAsk:'Lock this payroll? Payslips become read-only.',unlockReason:'Reason for unlocking',
statNote:'EPF, SOCSO, EIS and PCB follow the official tables and LHDN computerised method. Check the first real month against the KWSP / PERKESO tables and the LHDN e-PCB calculator before paying.',
newUser:'New HR user',editUser:'Edit user',level:'Level',setPw:'Password (min 6)',pwHintNew:'The person will be asked to change it after their first sign-in.',resetPw:'Set password',active:'Active',inactive:'Disabled',
adminHint:'Open HR logins at any level: HOD, Manager, Supervisor, Executive, Assistant, Intern. Each login needs a Staff ID registered in Staff records. A HOD sees Users and opens the levels below; the levels below HOD do not see Users and work with the functions ticked for them.',
subHint:'Open logins for the levels below HOD and tick the functions each person can use. Each login needs a Staff ID registered in Staff records.',
co:'Company',coName:'Company name',reg:'Company reg. no.',epfEmp:'EPF employer no.',socsoEmp:'SOCSO employer code',taxEmp:'LHDN employer no. (E)',
workT:'Working time & overtime',wStart:'Work starts',wEnd:'Work ends',grace:'Late after (minutes)',divisor:'Days per month for daily rate',dayHours:'Normal hours per day',otRates:'OT rates: normal day · rest day · public holiday',restDays:'Rest days',
dow:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],hol:'Public holidays',addHol:'Add',holHint:'Add national and Negeri Sembilan state holidays for the year. They mark attendance as public holiday and are skipped when counting leave days.',
who:'User',when:'Time',action:'Action',detail:'Detail',
t_saved:'Saved',t_denied:'You do not have permission for this',t_missing:'Please fill in the required fields',t_server:'Server error, please try again',t_baddate:'Enter a valid date',t_badnum:'Enter a valid number',t_badtime:'Time must be HH:MM',
t_stale:'This record has changed, please refresh',t_retry:'Please try again',t_enddate:'Enter the last working day for a resigned staff member',t_nofmt:'Staff no.: capital letters, numbers and -',t_noexists:'This staff no. already exists',
t_dates:'End date is before start date',t_days:'Days must be 0.5 steps and not more than the dates allow',t_overlap:'This person already has leave on these dates',payroll_locked:'Payroll for that month is locked',t_laterlocked:'Unlock the later months first',
t_uformat:'Username: 3–40 letters, numbers, . _ @ -',t_uexists:'Username already taken',t_pwshort:'Password must be at least 6 characters',t_oldpw:'Current password is wrong',t_samepw:'Choose a password different from the current one',
t_reportsto:'Choose an HR HOD',t_hasteam:'This HOD still has active HR Executives — move or disable them first',session:'Session expired, please sign in again'},
zh:{appName:'人事管理系统',username:'用户名 / Staff ID / Email',password:'密码',signIn:'登录',badLogin:'用户名或密码错误',tooMany:'错误次数太多，这个账号暂停登入 15 分钟。也可以用「忘记密码」重设。',disabledAcc:'这个账号已停用',logout:'退出',myPw:'我的密码',oldPw:'当前密码',newPw:'新密码（至少 6 位）',
mustChangeT:'请设置你自己的密码',mustChangeHint:'你的密码是管理员设定的，请先换一个新密码再继续。',mustChange:'请先修改密码',
save:'保存',total:'合计',pushBtn:'同步到其他 MOVE 系统',pushHint:'把这个人的 Staff ID、全名、昵称、职位、电话和电邮发送到他在销售、生产、会计、售后和管理 App 的账号',pushDone:'已发送到',pushNone:'这个人在其他 MOVE 系统还没有账号',src_management:'管理 App',src_aftersales:'售后系统',fullName:'全名（与身份证 / 护照相同）',nick:'昵称（报价单、发票、报表上显示）',noNick:'没有昵称',t_nick:'请填写昵称 —— 其他 MOVE 系统的单据只会显示昵称',cancel:'取消',close:'关闭',edit:'编辑',view:'查看',print:'打印',excel:'Excel',search:'搜索姓名或员工编号…',all:'全部',loading:'加载中…',noRows:'暂时没有资料',delAsk:'再按一次确认',
t_dash:'总览',t_staff:'员工档案',t_leave:'请假',t_att:'考勤',t_pay:'薪资',t_users:'用户',t_admin:'管理后台',t_set:'设置',t_audit:'审计记录',
lv_MA:'Master Admin',lv_HOD:'HOD',lv_MANAGER:'Manager',lv_SUPERVISOR:'Supervisor',lv_EXECUTIVE:'Executive',lv_ASSISTANT:'Assistant',lv_INTERN:'Intern',lv_EXEC:'Executive',funcs:'功能',fn_staff:'员工档案',fn_pay_edit:'薪资与银行资料',fn_leave:'登记请假',fn_leave_ok:'批准请假',fn_att:'考勤',fn_pay:'起草薪资',fn_pay_lock:'锁定薪资',fn_settings:'设置',fn_audit:'审计记录',fn_sync:'与其他系统同步',fn_users:'用户',funcsHint:'勾选这个人可以使用的功能。换等级时会自动带出该等级的常用功能。',hodAll:'HOD 拥有全部功能和「用户」。',k_F:'F · 自由职业（独立编号，不计入统计，发薪不扣 EPF / SOCSO / EIS / PCB）',ty_freelance:'自由职业',sidUser:'Staff ID（在员工档案里发出）*',sidUserHint:'每个用户都必须先在这里登记为员工。',t_sidneed:'请填写 Staff ID —— 先在员工档案里登记这个人',t_sidunknown:'这个 Staff ID 没有在 HR 登记',t_sidresigned:'这个人已离职',t_sidused:'这个 Staff ID 已经有 HR 登录账号',k_freelance:'自由职业（不计入）',
k_active:'在职员工',k_onleave:'今日请假',k_pending:'待批请假',k_payroll:'最近一期薪资（实发）',k_probation:'试用期',
pend:'待批请假',none:'暂无待批',upcoming:'未来 14 天请假',todo:'待补资料',todoHint:'缺少这些资料就无法正确发薪。',
noSalary:'未设底薪',noIc:'没有身份证/护照',noBank:'没有银行户口',noEpf:'没有 EPF 号码',probEnd:'试用期即将结束（30 天内转正）',
s_list:'员工名单',addStaff:'新增员工',sync:'从其他 MOVE 系统同步',syncing:'同步中…',syncRes:'{app}：已对上 {u} 人',syncUnreg:'{n} 人还没在 HR 登记：{who}',src_management:'管理系统',syncErr:'{app}：连不上',notLinked:'还没有连接其他 MOVE 系统（HR_LINK_KEY）',
staffNo:'员工编号',name:'姓名',dept:'部门',pos:'职位',join:'入职日期',src:'来源',status:'状态',
st_probation:'试用期',st_active:'在职',st_resigned:'已离职',src_manual:'HR 新增',src_accounting:'会计系统',src_sales:'销售系统',src_production:'生产系统',src_aftersales:'售后系统',kind:'员工类别',k_C:'C · 开创型',k_M:'M · 管理型',k_B:'B · Staff',k_I:'I · 兼职',k_T:'T · 无底薪合作销售 / 试用',noAuto:'留空则自动编下一个 MIT 编号',
srcOff:'{app} 里的账号已停用',syncNote:'姓名、职位、电话和电邮来自{app}，每次同步会更新。其他资料保存在 HR 系统。',
secPersonal:'个人资料',secJob:'雇佣资料',secPay:'薪资、银行与法定缴款',secLeave:'今年假期',
ic:'身份证 / 护照号码',dob:'出生日期',gender:'性别',g_M:'男',g_F:'女',nat:'国籍',nat_MY:'马来西亚公民',nat_PR:'永久居民',nat_FW:'外籍劳工',
marital:'报税身份（PCB）',mar_single:'单身',mar_married_nw:'已婚，配偶没工作',mar_married_w:'已婚，配偶有工作',children:'孩子人数（税务扣除）',
phone:'电话',email:'电邮',address:'地址',emergency:'紧急联络人',reportsTo:'汇报对象',empType:'雇佣类型',ty_perm:'长期',ty_contract:'合约',ty_part:'兼职',ty_intern:'实习',
confirm:'转正日期',endDate:'最后工作日',basic:'底薪 (RM)',allowance:'固定津贴 (RM)',bank:'银行',acc:'银行户口号码',epf:'EPF 号码',socso:'SOCSO 号码',tax:'所得税号码',
alOverride:'年假天数（留空 = 劳工法令最低标准）',notes:'备注',payLocked:'只有 HR 主管或 Master Admin 可以修改薪资和银行资料。',
type:'类型',from:'开始',to:'结束',days:'天数',reason:'原因',by:'登记人',decided:'审批人',approve:'批准',reject:'拒绝',cancelL:'取消请假',newLeave:'登记请假',
lst_pending:'待批',lst_approved:'已批准',lst_rejected:'已拒绝',lst_cancelled:'已取消',directOk:'直接批准（你有审批权）',
lt_AL:'年假',lt_SL:'病假',lt_HL:'住院假',lt_ML:'产假',lt_PL:'陪产假',lt_UL:'无薪假',lt_CL:'丧假',lt_RL:'补假',
s_records:'请假记录',s_bal:'假期余额',entitled:'应有',taken:'已用',left:'剩余',year:'年份',halfDay:'半天',workDays:'{n} 个工作日（已扣除休息日和公共假期）',
balWarn:'今年 {t} 只剩 {n} 天',eaNote:'劳工法令 1955 最低标准，按服务满几年（<2 / 2–5 / 5 年以上）：年假 8 / 12 / 16 天，病假 14 / 18 / 22 天，住院假 60 天；产假 98 天，陪产假 7 天。入职当年的年假按月份比例计算。',
s_day:'每日考勤',s_month:'月度汇总',s_import:'导入',date:'日期',in:'上班',out:'下班',otN:'平日加班',otR:'休息日加班',otP:'公假加班',note:'备注',saveDay:'保存考勤',
at_present:'出勤',at_late:'迟到',at_absent:'缺勤',at_half:'半天',at_leave:'请假',at_off:'休息日',at_ph:'公共假期',
holiday:'公共假期：{n}',restDay:'休息日',lockedMonth:'这个月的薪资已锁定，考勤只能查看',autoNote:'状态会按已批准的请假、休息日、公共假期和上班时间自动带出（{t} 加 {g} 分钟后算迟到），需要时可以手动改。',
impHint:'从打卡机导出的文件或 Excel 复制后贴在下面。栏位：员工编号 · 日期（YYYY-MM-DD 或 DD/MM/YYYY）· 上班（HH:MM）· 下班（HH:MM）· 加班时数（可不填）。同一人同一天的旧记录会被取代。',
preview:'预览',importN:'导入 {n} 行',badRows:'跳过 {n} 行（员工编号或日期不对）',
month:'月份',calc:'计算薪资',recalc:'重新计算',lock:'锁定并批准',unlock:'解锁',st_draft:'草稿',st_locked:'已锁定',noRun:'这个月还没有计算薪资。',
calcHint:'计算会包括当月在职、已设底薪的所有员工（自由职业者一定会列出：在他那一行填写服务费或佣金，不扣 EPF、SOCSO、EIS 和 PCB）：入职或离职当月按天数比例计算，加上考勤里的加班费，扣除已批准的无薪假。修改考勤、请假或底薪后请重新计算；工资单上手动调整的项目会保留。',
gross:'总薪',net:'实发',epfEe:'EPF（员工）',epfEr:'EPF（雇主）',socsoEe:'SOCSO（员工）',socsoEr:'SOCSO（雇主）',eisEe:'EIS（员工）',eisEr:'EIS（雇主）',pcb:'PCB 税',
slip:'工资单',slips:'工资单',editSlip:'调整工资单',bonus:'花红 / 佣金',otherAdd:'其他加项',otherDed:'其他扣项',label:'名称',unpaidDays:'无薪假天数（留空 = 按请假记录）',
otPay:'加班费',unpaid:'无薪假扣除',earn:'收入',ded:'扣除',erc:'雇主缴纳',prorated:'按 {d}/{m} 天计算',
agencies:'应付政府机构',toStaff:'应付员工（银行转账）',costTot:'雇主总成本',bankList:'银行转账名单',printAll:'打印全部工资单',
missing:'已跳过（未设底薪）：{n}',lockAsk:'确定锁定这期薪资？锁定后工资单不能再修改。',unlockReason:'解锁原因',
statNote:'EPF、SOCSO、EIS 和 PCB 按官方表格和 LHDN 电脑计算法计算。第一次正式发薪前，请用 KWSP / PERKESO 表格和 LHDN e-PCB 计算器核对一次。',
newUser:'新增 HR 用户',editUser:'修改用户',level:'等级',setPw:'密码（至少 6 位）',pwHintNew:'对方第一次登录后会被要求自行修改密码。',resetPw:'设置密码',active:'启用',inactive:'已停用',
adminHint:'可以开设任何等级的 HR 登录：HOD、Manager、Supervisor、Executive、Assistant、Intern。每个登录都需要先在员工档案里登记的 Staff ID。HOD 可以看到「用户」并开设比自己低的等级；HOD 以下看不到「用户」，只能使用为他们勾选的功能。',
subHint:'为 HOD 以下的等级开设登录，并为每个人勾选可以使用的功能。每个登录都需要先在员工档案里登记的 Staff ID。',
co:'公司',coName:'公司名称',reg:'公司注册号',epfEmp:'EPF 雇主号码',socsoEmp:'SOCSO 雇主编号',taxEmp:'LHDN 雇主号码 (E)',
workT:'工作时间与加班',wStart:'上班时间',wEnd:'下班时间',grace:'几分钟后算迟到',divisor:'日薪计算天数（每月）',dayHours:'每天正常工时',otRates:'加班倍数：平日 · 休息日 · 公共假期',restDays:'休息日',
dow:['日','一','二','三','四','五','六'],hol:'公共假期',addHol:'加入',holHint:'每年加入全国和森美兰州的公共假期。考勤会自动标为公共假期，计算请假天数时也会跳过。',
who:'用户',when:'时间',action:'操作',detail:'详情',
t_saved:'已保存',t_denied:'你没有这个权限',t_missing:'请填写必填项目',t_server:'服务器出错，请再试',t_baddate:'请输入正确日期',t_badnum:'请输入正确数字',t_badtime:'时间格式为 HH:MM',
t_stale:'这笔资料已有变动，请刷新',t_retry:'请再试一次',t_enddate:'离职员工请填写最后工作日',t_nofmt:'员工编号：大写字母、数字和 -',t_noexists:'这个员工编号已存在',
t_dates:'结束日期早于开始日期',t_days:'天数以 0.5 为单位，且不能超过日期范围',t_overlap:'这个人在这些日期已有请假',payroll_locked:'这个月的薪资已锁定',t_laterlocked:'请先解锁之后的月份',
t_uformat:'用户名：3–40 个字母、数字或 . _ @ -',t_uexists:'用户名已被使用',t_pwshort:'密码至少 6 位',t_oldpw:'当前密码不正确',t_samepw:'新密码不能和现在的一样',
t_reportsto:'请选择一位 HR 主管',t_hasteam:'这位主管还有在用的 HR 专员，请先转移或停用',session:'登录已过期，请重新登录'}};
Object.assign(I.en,{secC:'C Level access',cScope:'Systems',cNone:'No sign-in',cAll:'All Department',cSel:'Selected Department',cRights:'Rights',
  cApprove:'Approve',cEdit:'Edit (create / change)',cViewOnly:'Neither ticked = view only',cHint:'One password for every system ticked here. They sign in with their Staff ID or email. Users and system settings stay with Master Admin.',
  ap_sales:'Sales',ap_production:'Production',ap_accounting:'Accounting',ap_aftersales:'After Sales',ap_hr:'HR',ap_management:'Management App',
  cPwT:'C Level sign-in opened',cPwResetT:'New C Level password',cPwNote:'Give this password to {no} in person. It is shown only once. They sign in to every system above with their Staff ID or email and this password, and can change it under My password in any system.',
  cReset:'New C Level password',cResetAsk:'Make a new password for {no}? The old one stops working at once.',cOpen:'C Level sign-in: on',cClosed:'C Level sign-in: off',
  cBadge:'C Level',cRO:'view only',cAP:'can approve',cED:'can edit',
  noAccess:'This account has no access to this system. Ask HR to add it.',t_cnever:'C Level accounts cannot manage users or system settings — Master Admin does this.',
  t_creadonly:'Your C Level access here is view only — HR has not given you "Edit".',t_cnoapprove:'Your C Level access here does not include "Approve".',t_cnone:'This person has no C Level sign-in yet — set their access and save first.',
  del:'Delete',s_reg:'New staff & approvals',s_plist:'Staff list',s_pcalc:'Payroll Calculate & Submission',
  saveDraft:'Save draft',submitReg:'Submit for approval',regHint:'Save a draft any time. When the form is complete, submit it — a HR HOD or Master Admin approves it and the Staff ID is issued then. Salary and bank details are entered in Payroll → Staff list after approval.',
  rg_draft:'Draft',rg_submitted:'Waiting for approval',rg_rejected:'Sent back',regWait:'New staff waiting for approval',regNone:'No new-staff forms',regBy:'Prepared by',regSent:'Submitted',
  regOk:'Approved · Staff ID {no}',regSentT:'Submitted for approval',regDraftT:'Draft saved',rejNote:'Why is it sent back? (shown to the person who prepared it)',open:'Open',discard:'Discard',
  pwAskEdit:'Enter your password to edit this staff record',pwAskDel:'Enter your password to delete this staff record',delReason:'Reason for deleting',delNote:'The person is taken off the staff list. The record, Staff ID, payslips and audit trail are kept. Their HR login must be closed first.',
  confirm2:'Continue',secStat:'Statutory numbers',payInPlist:'Salary and bank details are kept in Payroll → Staff list.',approvedBy:'Approved by',preparedBy:'Prepared by',
  staffRec:'STAFF RECORD',plistHint:'Salary, allowance and bank account for each person in the staff list. Payroll Calculate uses these figures.',payEdit:'Salary & bank',noPayEdit:'Only people with the "Edit salary" function can change these.',
  t_pw:'Password is not correct',t_reason:'Please enter a reason',t_regwait:'This form is waiting for approval — only a HR HOD or Master Admin can change it now',t_hasuser:'This person still has an active HR login — close it in Users first'});
Object.assign(I.zh,{secC:'C Level 权限',cScope:'可进入的系统',cNone:'不开登入',cAll:'All Department（全部部门）',cSel:'Selected Department（选择部门）',cRights:'权限',
  cApprove:'审批',cEdit:'修改（新增 / 更改）',cViewOnly:'两个都不勾 = 只能查看',cHint:'这里勾选的所有系统共用一个密码，用 Staff ID 或 email 登入。用户管理和系统设定仍由 Master Admin 负责。',
  ap_sales:'Sales 销售',ap_production:'Production 生产',ap_accounting:'Accounting 会计',ap_aftersales:'After Sales 售后',ap_hr:'HR 人事',ap_management:'Management App',
  cPwT:'C Level 登入已开通',cPwResetT:'新的 C Level 密码',cPwNote:'请亲自把这个密码交给 {no}，它只会显示这一次。他可以用 Staff ID 或 email 加这个密码登入上面所有系统，并在任何一个系统的「我的密码」里修改。',
  cReset:'重设 C Level 密码',cResetAsk:'要为 {no} 产生新密码吗？旧密码会马上失效。',cOpen:'C Level 登入：已开通',cClosed:'C Level 登入：未开通',
  cBadge:'C Level',cRO:'只能查看',cAP:'可审批',cED:'可修改',
  noAccess:'这个账号没有这个系统的权限，请联系 HR 开通。',t_cnever:'C Level 账号不能管理用户或系统设定 —— 由 Master Admin 负责。',
  t_creadonly:'你在这里的 C Level 权限是「只能查看」—— HR 没有给你「修改」。',t_cnoapprove:'你在这里的 C Level 权限不包括「审批」。',t_cnone:'这个人还没有 C Level 登入 —— 请先设定权限并保存。',
  del:'删除',s_reg:'新员工登记与审批',s_plist:'员工薪资名单',s_pcalc:'薪资计算与提交',
  saveDraft:'保存草稿',submitReg:'提交审批',regHint:'可以随时保存草稿。资料填写完毕后提交 —— 由 HR 主管 (HOD) 或 Master Admin 批准，批准时才发出 Staff ID。薪资和银行资料在批准后到「薪资 → 员工薪资名单」填写。',
  rg_draft:'草稿',rg_submitted:'等待批准',rg_rejected:'已退回',regWait:'等待批准的新员工',regNone:'没有新员工登记',regBy:'填写人',regSent:'提交时间',
  regOk:'已批准 · Staff ID {no}',regSentT:'已提交审批',regDraftT:'草稿已保存',rejNote:'退回原因（填写人会看到）',open:'打开',discard:'删除草稿',
  pwAskEdit:'请输入你的密码以编辑这位员工的资料',pwAskDel:'请输入你的密码以删除这位员工',delReason:'删除原因',delNote:'这个人会从员工名单移除。档案、Staff ID、薪资单和审计记录都会保留。他的 HR 登录账号必须先停用。',
  confirm2:'继续',secStat:'法定缴款编号',payInPlist:'薪资和银行资料在「薪资 → 员工薪资名单」管理。',approvedBy:'批准人',preparedBy:'填写人',
  staffRec:'员工资料',plistHint:'员工名单里每个人的底薪、津贴和银行账号。薪资计算会使用这些数字。',payEdit:'薪资与银行',noPayEdit:'只有拥有「修改薪资」功能的人可以修改。',
  t_pw:'密码不正确',t_reason:'请填写原因',t_regwait:'这份登记正在等待批准 —— 现在只有 HR 主管或 Master Admin 可以修改',t_hasuser:'这个人还有在用的 HR 登录账号 —— 请先在「用户」里停用'});
Object.assign(I.en,{editReason:'Reason for this change',editReasonPh:'e.g. corrected IC number per new document',t_editreason:'Please write the reason for this change',t_hodoff:'Master Admin has switched off staff editing for HOD',accessT:'Access',hodEditT:'HOD can edit and delete people in the staff list',hodEditHint:'Every edit and delete still needs the HOD’s own password and a reason, and goes into the audit trail. Switch off to keep this for Master Admin only.',hodOnT:'HOD can now edit and delete staff',hodOffT:'Staff editing is now Master Admin only'});
Object.assign(I.zh,{editReason:'修改原因',editReasonPh:'例如：按新证件更正 IC 号码',t_editreason:'请填写修改原因',t_hodoff:'Master Admin 已关闭 HOD 编辑员工资料的权限',accessT:'权限',hodEditT:'HOD 可以编辑和删除员工资料',hodEditHint:'每次编辑或删除都要输入 HOD 自己的密码并填写原因，也会记录在操作记录里。关掉之后只有 Master Admin 能做。',hodOnT:'HOD 现在可以编辑和删除员工资料',hodOffT:'现在只有 Master Admin 能编辑和删除员工资料'});
let lang='en';try{lang=localStorage.getItem('mhr-lang')||'en'}catch(x){}
const T=(k,v)=>{let s=(I[lang][k]??I.en[k]??k);if(v)for(const x in v)s=s.replaceAll('{'+x+'}',v[x]);return s};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r2=x=>Math.round((x+Number.EPSILON)*100)/100;
const fmt=x=>Number(x||0).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2});
const pad=x=>String(x).padStart(2,'0');
const today=()=>new Date(Date.now()+8*36e5).toISOString().slice(0,10);
const addD=(s,d)=>{const t=new Date(s+'T00:00:00Z');t.setUTCDate(t.getUTCDate()+d);return t.toISOString().slice(0,10)};
const dow=s=>new Date(s+'T00:00:00Z').getUTCDay();
const dim=m=>new Date(+m.slice(0,4),+m.slice(5,7),0).getDate();
const DEPTS=['SALES','PRODUCTION','ACCOUNT','ADMINISTRATION','HR','LOGISTIC','MANAGEMENT','BUSINESS DEVELOPMENT','R&D','AFTER SALES'];
const LT=['AL','SL','HL','ML','PL','UL','CL','RL'];
const ATT=['present','late','absent','half','leave','off','ph'];
let me=null,D=null,tab='dash',sub={},MD=null;
const st={q:'',dept:'',status:'act',lyear:today().slice(0,4),lstatus:'',ltype:'',aday:today(),amonth:today().slice(0,7),pmonth:today().slice(0,7)};
const can=p=>!!me&&me.perms.includes(p);
function toast(m,err){const t=$('toast');t.textContent=m;t.className='toast on'+(err?' err':'');clearTimeout(t._);t._=setTimeout(()=>t.className='toast',err?4500:2400)}
const staffOf=id=>D.staff.find(s=>s.id===id)||{name:'?',no:''};
const byNo=no=>D.staff.find(s=>s.no===no);
const uname=u=>D.names[u]||u||'';
const pill=(c,t)=>`<span class="pill ${c}">${esc(t)}</span>`;
const empty=()=>`<p class="empty">${T('noRows')}</p>`;
const opts=(list,cur,lab)=>list.map(v=>`<option value="${esc(v)}" ${String(v)===String(cur??'')?'selected':''}>${esc(lab?lab(v):v)}</option>`).join('');
const fld=(id,lab,val,type='text',extra='')=>`<div><label for="${id}">${lab}</label><input id="${id}" type="${type}" value="${esc(val??'')}" ${extra}></div>`;
const sel=(id,lab,list,cur,labf,extra='')=>`<div><label for="${id}">${lab}</label><select id="${id}" ${extra}>${opts(list,cur,labf)}</select></div>`;
const v=id=>$(id)?.value?.trim()??'';
const isHol=d=>D.holidays.find(h=>h.date===d);
const isRest=d=>(D.work.restDays||[0]).includes(dow(d));

/* ---------- api ---------- */
async function load(){const r=await fetch('/api/state',{cache:'no-store'});if(r.status===401){me=null;D=null;return enter()}D=await r.json();me=D.me;enter()}
async function api(op,body){const r=await fetch('/api/action',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op,...body})});
  const j=await r.json().catch(()=>({error:'t_server'}));if(r.status===401){toast(T('session'),1);me=null;enter();return null}
  if(j.error){toast(T(j.error),1);return null}return j}
async function loadMonth(m){const r=await fetch('/api/month?m='+m,{cache:'no-store'});MD=r.ok?await r.json():null;return MD}

/* ---------- modal ---------- */
const M=$('modal');
function modal(h,wide){M.innerHTML=`<div class="box ${wide?'wide':''}">${h}</div>`;M.classList.add('on');M.querySelector('input,select,textarea')?.focus()}
function shut(){if(me?.mustChange)return;M.classList.remove('on');M.innerHTML=''}
M.addEventListener('click',e=>{if(e.target===M)shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&M.classList.contains('on'))shut()});
function pwForm(force){modal(`<h2>${T(force?'mustChangeT':'myPw')}</h2>${force?`<p class="hint">${T('mustChangeHint')}</p>`:''}
  <div class="grid" style="margin-top:12px">${fld('po',T('oldPw'),'','password','autocomplete="current-password"')}${fld('pn',T('newPw'),'','password','autocomplete="new-password"')}</div>
  <div class="foot">${force?'':`<button class="ghost" data-x>${T('cancel')}</button>`}<button id="pwSave">${T('save')}</button></div>`);
  $('pwSave').onclick=async()=>{if(await api('myPassword',{old:$('po').value,pw:$('pn').value})){me.mustChange=false;M.classList.remove('on');toast(T('t_saved'));load()}}}

/* ---------- shell ---------- */
function enter(){
  $('login').hidden=!!me;$('app').hidden=!me;
  $('lt').textContent=T('appName');$('llu').textContent=T('username');$('llp').textContent=T('password');$('lbtn').textContent=T('signIn');$('lforgot').textContent=lang==='zh'?'忘记密码？':'Forgot password?';$('llang').textContent=lang==='en'?'中文':'EN';
  if(!me)return;
  $('appName').textContent=T('appName');$('langBtn').textContent=lang==='en'?'中文':'EN';$('pwBtn').textContent=T('myPw');$('logout').textContent=T('logout');
  $('who').innerHTML=me.clevel?`${esc(me.name)}<em>${T('cBadge')} · ${[me.clevel.approve&&T('cAP'),me.clevel.edit&&T('cED')].filter(Boolean).join(' · ')||T('cRO')}</em>`:`${esc(me.name)}<em>${esc(me.position||T('lv_'+me.role))}${me.position?' · '+esc(T('lv_'+me.role)):''}</em>`;
  render();
  if(me.mustChange&&!M.classList.contains('on'))pwForm(true);
}
const TABS=()=>[['dash'],['staff','staff'],['leave','leave'],['att','att'],['pay','pay|pay_edit'],['users','users'],['set','settings'],['audit','audit']].filter(t=>!t[1]||t[1].split('|').some(can)).map(t=>t[0]);
const SUBS={staff:()=>['list','reg'],leave:['records','bal'],att:['day','month','import'],pay:()=>can('pay')?['plist','pcalc']:['plist']};
const SUBI={list:'👥 ',reg:'📝 ',plist:'👥 ',pcalc:'🧮 '};
const boss=()=>(me.role==='MA'||me.role==='HOD')&&(!me.clevel||!!me.clevel.approve);
const C_APPS=['sales','production','accounting','aftersales','hr','management'];
// C Level access block on the staff form (type C only); a C Level person sees it but cannot change it
function cBlock(s,lock){const sc=s.cScope||'',apps=s.cApps||[];const dis=lock?' disabled':'';
  return `<div id="cwrap"><div class="sec">${T('secC')}</div><p class="hint">${T('cHint')}</p>
  <div style="margin-top:10px"><label>${T('cScope')}</label><div class="row" style="gap:16px;flex-wrap:wrap">${[['',T('cNone')],['all',T('cAll')],['selected',T('cSel')]].map(([k,l])=>`<label style="display:flex;gap:6px;align-items:center;color:var(--ink)"><input type="radio" name="cscope" value="${k}"${sc===k?' checked':''}${dis}>${l}</label>`).join('')}</div></div>
  <div id="capps" style="margin-top:10px;display:${sc==='selected'?'flex':'none'};gap:8px 16px;flex-wrap:wrap">${C_APPS.map(a=>`<label style="display:flex;gap:6px;align-items:center;color:var(--ink)"><input type="checkbox" data-capp="${a}"${apps.includes(a)?' checked':''}${dis}>${T('ap_'+a)}</label>`).join('')}</div>
  <div style="margin-top:12px"><label>${T('cRights')}</label><div class="row" style="gap:16px;flex-wrap:wrap"><label style="display:flex;gap:6px;align-items:center;color:var(--ink)"><input type="checkbox" id="capprove"${s.cApprove?' checked':''}${dis}>${T('cApprove')}</label><label style="display:flex;gap:6px;align-items:center;color:var(--ink)"><input type="checkbox" id="cedit"${s.cEdit?' checked':''}${dis}>${T('cEdit')}</label></div><p class="hint">${T('cViewOnly')}</p></div></div>`}
const cVals=()=>({cScope:(M.querySelector('input[name=cscope]:checked')||{}).value||'',cApps:[...M.querySelectorAll('[data-capp]:checked')].map(x=>x.dataset.capp),cApprove:!!$('capprove')?.checked,cEdit:!!$('cedit')?.checked});
function cPwShow(r){if(!r||!r.cPassword)return;modal(`<h2>${T(r.reset?'cPwResetT':'cPwT')}</h2><p class="note">${T('cPwNote',{no:esc(r.cNo||'')})}</p><div class="code" style="font-size:22px;letter-spacing:.08em;margin:16px 0;user-select:all">${esc(r.cPassword)}</div><div class="foot"><button data-x>${T('close')}</button></div>`)}
const canEditStaff=()=>!!D.staffEdit;
const regWaiting=()=>(D.regs||[]).filter(r=>r.reg==='submitted').length;
function render(){
  if(!TABS().includes(tab))tab='dash';
  const pend=D.leaves.filter(l=>l.status==='pending').length;
  $('nav').innerHTML=TABS().map(t=>`<button data-tab="${t}" class="${t===tab?'on':''}">${t==='users'&&me.role==='MA'?T('t_admin'):T('t_'+t)}${(t==='dash'||t==='leave')&&pend&&can('leave_ok')?`<span class="badge">${pend}</span>`:''}${t==='staff'&&boss()&&regWaiting()?`<span class="badge">${regWaiting()}</span>`:''}</button>`).join('');
  const subs=typeof SUBS[tab]==='function'?SUBS[tab]():SUBS[tab];let s=subs?(sub[tab]=subs.includes(sub[tab])?sub[tab]:subs[0]):null;
  $('main').innerHTML=(subs?`<div class="subtabs">${subs.map(x=>`<button data-sub="${x}" class="${x===s?'on':''}">${SUBI[x]||''}${T('s_'+x)}${x==='reg'&&regWaiting()?`<span class="badge">${regWaiting()}</span>`:''}</button>`).join('')}</div>`:'')+'<div id="view"></div>';
  ({dash:vDash,staff:s==='reg'?vReg:vStaff,leave:s==='bal'?vBal:vLeave,att:s==='month'?vAttMonth:s==='import'?vImport:vAttDay,pay:s==='pcalc'?vPay:vPList,users:vUsers,set:vSet,audit:vAudit}[tab])();
}
const view=h=>{$('view').innerHTML=h};

/* ---------- leave entitlement ---------- */
function yearsAt(join,d){if(!join)return 0;let y=+d.slice(0,4)-+join.slice(0,4);if(d.slice(5)<join.slice(5))y--;return Math.max(0,y)}
function entitled(s,type,year){
  const ref=year+'-01-01',y=yearsAt(s.join,ref>s.join?ref:s.join);
  const half=x=>Math.floor(x*2)/2;
  if(type==='AL'){let base=s.al!=null?s.al:(y<2?8:y<5?12:16);
    if(s.join&&s.join.slice(0,4)===String(year)){const mths=12-+s.join.slice(5,7)+1;base=half(base*mths/12)}
    if(s.join&&s.join.slice(0,4)>String(year))return 0;return base}
  return {SL:y<2?14:y<5?18:22,HL:60,ML:98,PL:7}[type]??null}
const takenOf=(sid,type,year)=>D.leaves.filter(l=>l.sid===sid&&l.type===type&&l.status==='approved'&&l.from.slice(0,4)===String(year)).reduce((a,l)=>a+l.days,0);
function workDays(f,t){let n=0;for(let d=f;d<=t;d=addD(d,1))if(!isRest(d)&&!isHol(d))n++;return n}
const onLeave=(sid,d)=>D.leaves.find(l=>l.sid===sid&&l.status==='approved'&&l.from<=d&&l.to>=d);
const activeOn=(s,d)=>(!s.join||s.join<=d)&&(!s.end||s.end>=d)&&(s.status!=='resigned'||(s.end&&s.end>=d));

/* ---------- dashboard ---------- */
const lst=l=>pill(l.status==='approved'?'posted':l.status==='pending'?'draft':l.status==='rejected'?'overdue':'void',T('lst_'+l.status));
function leaveRows(list,acts){return `<table class="stack"><thead><tr><th>${T('name')}</th><th>${T('type')}</th><th>${T('from')}</th><th>${T('to')}</th><th class="n">${T('days')}</th><th>${T('reason')}</th><th>${T('status')}</th><th></th></tr></thead><tbody>${list.map(l=>{const s=staffOf(l.sid);
  return `<tr><td class="k"><b>${esc(s.name)}</b> <span class="hint">${esc(s.no)}</span></td><td class="k">${T('lt_'+l.type)}</td><td class="k">${l.from}</td><td>${l.to}</td><td class="n">${l.days}</td><td>${esc(l.reason)}</td><td class="k">${lst(l)}<div class="hint">${esc(uname(l.decidedBy||l.by))}</div></td>
  <td><div class="acts">${acts&&l.status==='pending'&&can('leave_ok')?`<button class="sm" data-lok="${l.id}">${T('approve')}</button><button class="sm ghost" data-lno="${l.id}">${T('reject')}</button>`:''}
  ${acts&&(l.status==='approved'?can('leave_ok'):l.status==='pending'&&(l.by===me.u||can('leave_ok')))?`<button class="sm ghost" data-lcx="${l.id}">${T('cancelL')}</button>`:''}</div></td></tr>`}).join('')}</tbody></table>`}
function vDash(){
  const t=today(),free=s=>/^MIT-F/.test(s.no||''),allAct=D.staff.filter(s=>s.status!=='resigned'),act=allAct.filter(s=>!free(s)),nFree=allAct.length-act.length;
  const ol=D.leaves.filter(l=>l.status==='approved'&&l.from<=t&&l.to>=t),pend=D.leaves.filter(l=>l.status==='pending');
  const up=D.leaves.filter(l=>l.status==='approved'&&l.from>t&&l.from<=addD(t,14)).sort((a,b)=>a.from.localeCompare(b.from));
  const run=D.runs[0];
  const pv=can('pay')||can('pay_edit'),todo=act.map(s=>({s,m:[pv&&!/^MIT-T/.test(s.no||'')&&!(s.basic>0)&&T('noSalary'),!s.nick&&T('noNick'),!s.ic&&T('noIc'),pv&&!s.acc&&T('noBank'),s.nat!=='FW'&&!s.epf&&T('noEpf')].filter(Boolean)})).filter(x=>x.m.length);
  const prob=act.filter(s=>s.status==='probation'&&s.confirm&&s.confirm<=addD(t,30));
  view(`<div class="kpis"><div class="kpi"><span>${T('k_active')}</span><b>${act.length}</b>${nFree?`<span>+ ${nFree} ${T('k_freelance')}</span>`:''}</div><div class="kpi"><span>${T('k_onleave')}</span><b>${ol.length}</b></div>
  <div class="kpi"><span>${T('k_pending')}</span><b>${pend.length}</b></div><div class="kpi"><span>${T('k_payroll')}</span><b>${run?`RM ${fmt(run.net)}`:'—'}</b>${run?`<span>${run.month} · ${T('st_'+run.status)}</span>`:''}</div></div>
  ${boss()&&regWaiting()?`<div class="card"><h2>${T('regWait')}</h2>${regRows(D.regs.filter(r=>r.reg==='submitted'))}</div>`:''}
  <div class="card"><h2>${T('pend')}</h2>${pend.length?leaveRows(pend,1):`<p class="empty">${T('none')}</p>`}</div>
  <div class="card"><h2>${T('k_onleave')}</h2>${ol.length?leaveRows(ol):empty()}</div>
  <div class="card"><h2>${T('upcoming')}</h2>${up.length?leaveRows(up):empty()}</div>
  ${prob.length?`<div class="card"><h2>${T('probEnd')}</h2><table class="stack"><thead><tr><th>${T('name')}</th><th>${T('dept')}</th><th>${T('join')}</th><th>${T('confirm')}</th></tr></thead><tbody>${prob.map(s=>`<tr data-staff="${s.id}" style="cursor:pointer"><td><b>${esc(s.name)}</b></td><td>${esc(s.dept)}</td><td>${s.join||''}</td><td>${s.confirm}</td></tr>`).join('')}</tbody></table></div>`:''}
  ${can('staff')&&todo.length?`<div class="card"><h2>${T('todo')}</h2><p class="hint" style="margin-top:-6px;margin-bottom:10px">${T('todoHint')}</p><table class="stack"><thead><tr><th>${T('staffNo')}</th><th>${T('name')}</th><th>${T('dept')}</th><th>${T('status')}</th></tr></thead><tbody>${todo.map(x=>`<tr data-staff="${x.s.id}" style="cursor:pointer"><td class="code">${esc(x.s.no)}</td><td>${esc(x.s.name)}</td><td>${esc(x.s.dept)}</td><td class="flag">${x.m.join(' · ')}</td></tr>`).join('')}</tbody></table></div>`:''}`)}

/* ---------- staff ---------- */
const srcLab=s=>T('src_'+s);
// result of sending one person's HR details to their accounts in the other MOVE apps
function pushToast(list,saved){if(!list||!list.length)return toast((saved?T('t_saved')+' · ':'')+T('pushNone'));
  const bad=list.filter(p=>!p.ok);toast((saved?T('t_saved')+' · ':'')+T('pushDone')+': '+list.map(p=>(T('src_'+p.app)||p.app)+(p.ok?' ✓':' ✗')).join(' · '),bad.length>0)}
function vStaff(){
  const q=st.q.toLowerCase();
  const list=D.staff.filter(s=>(!st.dept||s.dept===st.dept)&&(st.status==='all'||(st.status==='act'?s.status!=='resigned':s.status===st.status))&&(!q||(s.name+' '+(s.nick||'')+' '+s.no+' '+(s.pos||'')).toLowerCase().includes(q)));
  view(`<div class="phead"><h2>${T('s_list')} · ${list.length}</h2><div class="acts">${can('sync')?`<button class="ghost" id="syncBtn" ${D.linked?'':'disabled'} title="${D.linked?'':esc(T('notLinked'))}">↻ ${T('sync')}</button>`:''}<button class="ghost" id="stXl">${T('excel')}</button><button id="stAdd">${T('addStaff')}</button></div></div>
  ${D.linked?'':`<p class="note">${T('notLinked')}</p>`}
  <div class="row" style="margin-bottom:12px"><div style="flex:2 1 220px"><input id="stq" type="search" name="hr-staff-filter" autocomplete="off" data-lpignore="true" data-1p-ignore data-bwignore readonly onpointerdown="this.removeAttribute('readonly')" onfocus="this.removeAttribute('readonly')" placeholder="${T('search')}" value="${esc(st.q)}"></div>
  <div><select id="stdept"><option value="">${T('all')} · ${T('dept')}</option>${opts(DEPTS,st.dept)}</select></div>
  <div><select id="ststat">${opts(['act','probation','active','resigned','all'],st.status,x=>x==='act'?T('st_active')+' + '+T('st_probation'):x==='all'?T('all'):T('st_'+x))}</select></div></div>
  ${list.length?`<table class="stack"><thead><tr><th>${T('staffNo')}</th><th>${T('name')}</th><th>${T('dept')}</th><th>${T('pos')}</th><th>${T('join')}</th><th>${T('status')}</th><th></th></tr></thead><tbody>
  ${list.map(s=>`<tr data-staff="${s.id}" style="cursor:pointer"><td class="code k">${esc(s.no)}</td><td class="k"><b>${esc(s.name)}</b>${s.nick?`<div class="hint">${esc(s.nick)}</div>`:`<div class="flag">${T('noNick')}</div>`}</td><td>${esc(s.dept)}</td><td>${esc(s.pos)}</td><td>${s.join||''}</td>
  <td class="k">${pill(s.status==='active'?'posted':s.status==='probation'?'draft':'void',T('st_'+s.status))}${s.extOn===false?`<div class="flag">${T('srcOff',{app:srcLab(s.src)})}</div>`:''}</td>
  <td><div class="acts"><button class="sm ghost" data-stv="${s.id}">${T('view')}</button>${canEditStaff()?`<button class="sm ghost" data-ste="${s.id}">${T('edit')}</button><button class="sm danger" data-std="${s.id}">${T('del')}</button>`:''}</div></td></tr>`).join('')}</tbody></table>`:empty()}`);
  $('stAdd').onclick=()=>staffForm();
  $('stXl').onclick=()=>xlsx([['Staff no','Full name','Nickname','Department','Job title','Status','Type','Join','Confirm','End','IC','Phone','Email','EPF','SOCSO','Tax'],
    ...list.map(s=>[s.no,s.name,s.nick||'',s.dept,s.pos,s.status,s.type,s.join,s.confirm,s.end,s.ic,s.phone,s.email,s.epf,s.socso,s.tax])],'MOVE staff '+today());
  if($('syncBtn'))$('syncBtn').onclick=async e=>{e.target.disabled=true;e.target.textContent=T('syncing');const r=await api('staffSync',{});
    if(r){toast(r.result.map(x=>x.error?T('syncErr',{app:srcLab(x.app)}):T('syncRes',{app:srcLab(x.app),u:x.upd})+(x.unreg&&x.unreg.length?' · '+T('syncUnreg',{n:x.unreg.length,who:x.unreg.join(', ')}):'')).join(' · '),r.result.some(x=>x.error));await load()}else render()};
}
// One form for new-staff registrations (draft → submit) and for editing someone in the staff list (HOD / MA, password already given)
function staffForm(id,pw){
  const reg=id?(D.regs||[]).find(x=>x.id===id):null,s=reg||(id?D.staff.find(x=>x.id===id):{status:'probation',type:'perm',nat:'MY',marital:'single',children:0,dept:'ADMINISTRATION'});
  const approved=!!id&&!reg,y=today().slice(0,4);
  const mine=!reg||boss()||(reg.by===me.u&&reg.reg!=='submitted');
  const ro=approved?!pw:!can('staff')||!mine;
  const people=D.staff.filter(x=>x.status!=='resigned'&&x.id!==id).map(x=>x.no);
  const curKind=reg?reg.kind||'B':(s.no||'').match(/^MIT-([CMBITF])/)?.[1]||'B';
  const bal=approved?['AL','SL','HL'].map(k=>{const e=entitled(s,k,y),u=takenOf(s.id,k,y);return `<tr><td>${T('lt_'+k)}</td><td class="n">${e}</td><td class="n">${u}</td><td class="n ${e-u<0?'neg':''}">${e-u}</td></tr>`}).join('')+`<tr><td>${T('lt_UL')}</td><td class="n">—</td><td class="n">${takenOf(s.id,'UL',y)}</td><td class="n">—</td></tr>`:'';
  modal(`<div class="phead"><h2>${approved?esc(s.name)+' <span class="hint">'+esc(s.no)+'</span>':reg?esc(s.name):T('addStaff')}</h2>${reg?regPill(reg):''}</div>
  ${!approved?`<p class="note">${T('regHint')}</p>`:''}${reg&&reg.reg==='rejected'&&reg.note?`<p class="note flag">${T('rg_rejected')}: ${esc(reg.note)}</p>`:''}
  <div class="sec">${T('secPersonal')}</div><div class="grid">
  ${!approved||/^MIT-[CMBITF]/.test(s.no||'')?sel('fkind',T('kind')+' *',['C','M','B','I','T','F'],curKind,x=>T('k_'+x)):''}${fld('fname',T('fullName')+' *',s.name)}${fld('fnick',T('nick')+' *',s.nick,'text','maxlength="40"')}${fld('fic',T('ic'),s.ic)}${fld('fdob',T('dob'),s.dob,'date')}
  ${sel('fgen',T('gender'),['','M','F'],s.gender,x=>x?T('g_'+x):'—')}${sel('fnat',T('nat'),['MY','PR','FW'],s.nat,x=>T('nat_'+x))}
  ${sel('fmar',T('marital'),['single','married_nw','married_w'],s.marital,x=>T('mar_'+x))}${fld('fkid',T('children'),s.children,'number','min="0" max="20"')}
  ${fld('fphone',T('phone'),s.phone,'tel')}${fld('femail',T('email'),s.email,'email')}${fld('faddr',T('address'),s.address)}${fld('femg',T('emergency'),s.emergency)}</div>
  <div class="sec">${T('secJob')}</div><div class="grid">
  ${sel('fdept',T('dept')+' *',DEPTS,s.dept)}${fld('fpos',T('pos'),s.pos)}${sel('fto',T('reportsTo'),['',...people],s.to,x=>x?x+' · '+(byNo(x)?.name||''):'—')}
  ${sel('ftype',T('empType'),['perm','contract','part','intern','freelance'],s.type,x=>T('ty_'+x))}${sel('fstat',T('status'),['probation','active','resigned'],s.status,x=>T('st_'+x))}
  ${fld('fjoin',T('join'),s.join,'date')}${fld('fconf',T('confirm'),s.confirm,'date')}${fld('fend',T('endDate'),s.end,'date')}${fld('fal',T('alOverride'),s.al,'number','min="0" max="60"')}</div>
  ${cBlock(s,!!me.clevel)}
  <div class="sec">${T('secStat')}</div><p class="hint">${T('payInPlist')}</p><div class="grid">${fld('fepf',T('epf'),s.epf)}${fld('fsocso',T('socso'),s.socso)}${fld('ftax',T('tax'),s.tax)}</div>
  <div style="margin-top:14px"><label for="fnotes">${T('notes')}</label><textarea id="fnotes">${esc(s.notes||'')}</textarea></div>
  ${approved?`<div class="sec">${T('secLeave')} ${y}</div><table><thead><tr><th>${T('type')}</th><th class="n">${T('entitled')}</th><th class="n">${T('taken')}</th><th class="n">${T('left')}</th></tr></thead><tbody>${bal}</tbody></table>`:''}
  ${approved&&pw?`<div style="margin-top:14px"><label for="freason">${T('editReason')} *</label><input id="freason" maxlength="300" placeholder="${esc(T('editReasonPh'))}"></div>`:''}
  <div class="foot"><button class="ghost" data-x>${T('close')}</button>${approved&&pw?`<button class="ghost" id="fpush" title="${esc(T('pushHint'))}">↻ ${T('pushBtn')}</button><button id="fsave">${T('save')}</button>`:''}
  ${!approved&&!ro?`<button class="ghost" id="fdraft">${T('saveDraft')}</button><button id="fsubmit">${T('submitReg')}</button>`:''}${reg&&reg.reg==='submitted'&&boss()?`<button class="ghost" data-rno="${reg.id}">${T('reject')}</button><button data-rok="${reg.id}">${T('approve')}</button>`:''}</div>`,true);
  const cShow=()=>{$('cwrap').hidden=($('fkind')?v('fkind'):curKind)!=='C'};cShow();if($('fkind'))$('fkind').addEventListener('change',cShow);
  M.querySelectorAll('input[name=cscope]').forEach(x=>x.onchange=()=>{$('capps').style.display=x.value==='selected'&&x.checked?'flex':'none'});
  if(ro){M.querySelectorAll('.box input,.box select,.box textarea').forEach(x=>x.disabled=true);return}
  const body=mode=>({id,pw,mode,kind:$('fkind')?v('fkind'):'',name:v('fname'),nick:v('fnick'),ic:v('fic'),dob:v('fdob'),gender:v('fgen'),nat:v('fnat'),marital:v('fmar'),children:v('fkid'),
    phone:v('fphone'),email:v('femail'),address:v('faddr'),emergency:v('femg'),dept:v('fdept'),pos:v('fpos'),to:v('fto'),type:v('ftype'),status:v('fstat'),
    join:v('fjoin'),confirm:v('fconf'),end:v('fend'),al:v('fal'),epf:v('fepf'),socso:v('fsocso'),tax:v('ftax'),notes:$('fnotes').value,reason:$('freason')?$('freason').value:'',...cVals()});
  if($('fpush'))$('fpush').onclick=async e=>{e.target.disabled=true;const r=await api('staffPush',{id});e.target.disabled=false;if(r)pushToast(r.pushed)};
  if($('fsave'))$('fsave').onclick=async()=>{if(!v('freason'))return toast(T('t_editreason'),1);const r=await api('staffSave',body('edit'));if(r){M.classList.remove('on');if(r.pushed&&r.pushed.length)pushToast(r.pushed,true);else toast(T('t_saved'));await load();cPwShow(r)}};
  const go=mode=>async()=>{const r=await api('staffSave',body(mode));if(r){M.classList.remove('on');toast(T(mode==='submit'?'regSentT':'regDraftT'));sub.staff='reg';tab='staff';load()}};
  if($('fdraft'))$('fdraft').onclick=go('draft');
  if($('fsubmit'))$('fsubmit').onclick=go('submit');
}
// HOD / Master Admin: password before Edit or Delete (checked by the server; both are written to the audit trail)
function pwGate(id,del){const s=D.staff.find(x=>x.id===id);if(!s)return;
  modal(`<h2>${T(del?'pwAskDel':'pwAskEdit')}</h2><p class="hint">${esc(s.no)} · ${esc(s.name)}${s.nick?' ('+esc(s.nick)+')':''}</p>
  ${del?`<p class="note">${T('delNote')}</p>`:''}<div class="grid" style="margin-top:12px">${fld('gpw',T('password'),'','password','autocomplete="current-password"')}${del?fld('greason',T('delReason'),''):''}</div>
  <div class="foot"><button class="ghost" data-x>${T('cancel')}</button><button id="ggo" class="${del?'danger':''}">${T(del?'del':'confirm2')}</button></div>`);
  const go=async()=>{const pw=$('gpw').value;if(!pw)return toast(T('t_pw'),1);
    if(del){if(!v('greason'))return toast(T('t_reason'),1);if(await api('staffDelete',{id,pw,reason:v('greason')})){M.classList.remove('on');toast(T('t_saved'));load()}return}
    if(await api('pwCheck',{pw,id}))staffForm(id,pw)};
  $('ggo').onclick=go;$('gpw').onkeydown=e=>{if(e.key==='Enter'&&!del)go()}}
// read-only record (no salary) with an A4 print
function staffSheet(s){const c=D.company||{},row=(a,b)=>`<tr><th>${esc(a)}</th><td>${esc(b??'')||'—'}</td></tr>`,y=today().slice(0,4);
  return `<div class="a4"><div class="a4h"><div><b style="font-size:15px">${esc(c.name||'MOVE INDUSTRIAL TECHNOLOGY SDN BHD')}</b>${c.reg?`<div>${esc(c.reg)}</div>`:''}${c.address?`<div>${esc(c.address)}</div>`:''}</div>
  <div style="text-align:right"><b style="font-size:15px">${T('staffRec')}</b><div class="code" style="font-size:14px">${esc(s.no)}</div><div>${today()}</div></div></div>
  <h3>${T('secPersonal')}</h3><table class="kv">${row(T('fullName'),s.name)}${row(T('nick'),s.nick)}${row(T('kind'),T('k_'+((s.no||'').match(/^MIT-([CMBITF])/)?.[1]||'B')))}${row(T('ic'),s.ic)}${row(T('dob'),s.dob)}${row(T('gender'),s.gender?T('g_'+s.gender):'')}
  ${row(T('nat'),T('nat_'+s.nat))}${row(T('marital'),T('mar_'+s.marital))}${row(T('children'),String(s.children??0))}${row(T('phone'),s.phone)}${row(T('email'),s.email)}${row(T('address'),s.address)}${row(T('emergency'),s.emergency)}</table>
  <h3>${T('secJob')}</h3><table class="kv">${row(T('dept'),s.dept)}${row(T('pos'),s.pos)}${row(T('reportsTo'),s.to?s.to+' · '+(byNo(s.to)?.name||''):'')}${row(T('empType'),T('ty_'+s.type))}${row(T('status'),T('st_'+s.status))}
  ${row(T('join'),s.join)}${row(T('confirm'),s.confirm)}${row(T('endDate'),s.end)}</table>
  ${/^MIT-C/.test(s.no||'')?`<h3>${T('secC')}</h3><table class="kv">${row(T('cScope'),!s.cScope?T('cNone'):s.cScope==='all'?T('cAll'):s.cApps.map(a=>T('ap_'+a)).join(', '))}${row(T('cRights'),s.cScope?[s.cApprove&&T('cApprove'),s.cEdit&&T('cEdit')].filter(Boolean).join(' · ')||T('cRO'):'—')}${row(T('secC'),T(s.cOpen?'cOpen':'cClosed'))}</table>`:''}
  <h3>${T('secStat')}</h3><table class="kv">${row(T('epf'),s.epf)}${row(T('socso'),s.socso)}${row(T('tax'),s.tax)}</table>
  <h3>${T('secLeave')} ${y}</h3><table class="kv">${['AL','SL','HL'].map(k=>{const e=entitled(s,k,y),u=takenOf(s.id,k,y);return row(T('lt_'+k),`${T('entitled')} ${e} · ${T('taken')} ${u} · ${T('left')} ${e-u}`)}).join('')}</table>
  ${s.notes?`<h3>${T('notes')}</h3><p style="white-space:pre-wrap">${esc(s.notes)}</p>`:''}
  <p class="hint" style="margin-top:16px">${T('preparedBy')}: ${esc(uname(s.madeBy)||'—')} · ${T('approvedBy')}: ${esc(uname(s.okBy)||'—')}${s.okAt?' · '+esc(s.okAt):''}</p></div>`}
function staffView(id){const s=D.staff.find(x=>x.id===id);if(!s)return;
  modal(`<div class="phead" style="margin-bottom:8px"><div class="acts" style="margin-left:auto">${canEditStaff()?`<button class="ghost sm" data-ste="${id}">${T('edit')}</button>`:''}${s.cOpen&&!me.clevel&&(me.role==='MA'||me.role==='HOD')?`<button class="ghost sm" data-creset="${id}" data-cno="${esc(s.no)}">🔑 ${T('cReset')}</button>`:''}<button id="vprint">🖨 ${T('print')} (A4)</button></div></div>${staffSheet(s)}
  <div class="foot"><button class="ghost" data-x>${T('close')}</button></div>`,true);
  $('vprint').onclick=()=>{$('print').innerHTML=staffSheet(s);window.print()}}
/* ---------- new staff registrations ---------- */
const regPill=r=>pill(r.reg==='submitted'?'draft':r.reg==='rejected'?'overdue':'void',T('rg_'+r.reg));
function regRows(list){return `<table class="stack"><thead><tr><th>${T('name')}</th><th>${T('dept')}</th><th>${T('kind')}</th><th>${T('regBy')}</th><th>${T('status')}</th><th></th></tr></thead><tbody>${list.map(r=>`<tr>
  <td class="k"><b>${esc(r.name)}</b>${r.nick?`<div class="hint">${esc(r.nick)}</div>`:''}</td><td>${esc(r.dept)}</td><td>${r.kind?T('k_'+r.kind):'—'}</td><td>${esc(uname(r.by))}${r.subAt?`<div class="hint">${T('regSent')} ${esc(r.subAt)}</div>`:''}</td>
  <td class="k">${regPill(r)}${r.reg==='rejected'&&r.note?`<div class="flag">${esc(r.note)}</div>`:''}</td>
  <td><div class="acts"><button class="sm ghost" data-ropen="${r.id}">${T('open')}</button>${r.reg==='submitted'&&boss()?`<button class="sm" data-rok="${r.id}">${T('approve')}</button><button class="sm ghost" data-rno="${r.id}">${T('reject')}</button>`:''}
  ${r.reg!=='submitted'&&(boss()||r.by===me.u)?`<button class="sm ghost" data-rdel="${r.id}">${T('discard')}</button>`:''}</div></td></tr>`).join('')}</tbody></table>`}
function vReg(){const list=D.regs||[];
  view(`<div class="phead"><h2>${T('s_reg')} · ${list.length}</h2><div class="acts">${can('staff')?`<button id="stAdd">${T('addStaff')}</button>`:''}</div></div><p class="hint" style="margin-bottom:12px">${T('regHint')}</p>
  ${list.length?regRows(list):`<p class="empty">${T('regNone')}</p>`}`);
  if($('stAdd'))$('stAdd').onclick=()=>staffForm()}
function regReject(id){modal(`<h2>${T('reject')}</h2><div style="margin-top:12px">${fld('rnote',T('rejNote'),'')}</div><div class="foot"><button class="ghost" data-x>${T('cancel')}</button><button class="danger" id="rgo">${T('reject')}</button></div>`);
  $('rgo').onclick=async()=>{if(!v('rnote'))return toast(T('t_reason'),1);if(await api('staffReject',{id,note:v('rnote')})){M.classList.remove('on');toast(T('rg_rejected'));load()}}}
/* ---------- payroll → staff list (salary & bank) ---------- */
function vPList(){const pe=can('pay_edit'),q=st.q.toLowerCase();
  const list=D.staff.filter(s=>s.status!=='resigned'&&(!q||(s.name+' '+(s.nick||'')+' '+s.no).toLowerCase().includes(q)));
  const tb=r2(list.reduce((a,s)=>a+(s.basic||0),0)),ta=r2(list.reduce((a,s)=>a+(s.allowance||0),0));
  view(`<div class="phead"><h2>${T('s_plist')} · ${list.length}</h2><div class="acts"><button class="ghost" id="plXl">${T('excel')}</button></div></div>
  <p class="hint" style="margin-bottom:12px">${T('plistHint')}${pe?'':' '+T('noPayEdit')}</p>
  <div class="row" style="margin-bottom:12px"><div style="flex:2 1 220px"><input id="stq" type="search" name="hr-staff-filter" autocomplete="off" data-lpignore="true" data-1p-ignore data-bwignore readonly onpointerdown="this.removeAttribute('readonly')" onfocus="this.removeAttribute('readonly')" placeholder="${T('search')}" value="${esc(st.q)}"></div></div>
  ${list.length?`<div class="scroll"><table class="stack"><thead><tr><th>${T('staffNo')}</th><th>${T('name')}</th><th>${T('dept')}</th><th class="n">${T('basic')}</th><th class="n">${T('allowance')}</th><th>${T('bank')}</th><th>${T('acc')}</th><th>${T('epf')}</th><th>${T('socso')}</th><th>${T('tax')}</th><th></th></tr></thead><tbody>
  ${list.map(s=>`<tr><td class="code k">${esc(s.no)}</td><td class="k"><b>${esc(s.name)}</b>${s.nick?`<div class="hint">${esc(s.nick)}</div>`:''}</td><td>${esc(s.dept)}</td><td class="n k">${s.basic>0||/^MIT-[FT]/.test(s.no)?fmt(s.basic):`<span class="flag">${T('noSalary')}</span>`}</td><td class="n">${fmt(s.allowance)}</td>
  <td>${esc(s.bank)}</td><td class="code">${esc(s.acc)}</td><td>${esc(s.epf)}</td><td>${esc(s.socso)}</td><td>${esc(s.tax)}</td><td>${pe?`<button class="sm ghost" data-ppay="${s.id}">${T('edit')}</button>`:''}</td></tr>`).join('')}
  <tr class="tot"><td colspan="3">${T('total')} · ${list.length}</td><td class="n">${fmt(tb)}</td><td class="n">${fmt(ta)}</td><td colspan="6"></td></tr></tbody></table></div>`:empty()}`);
  $('plXl').onclick=()=>xlsx([['Staff no','Full name','Nickname','Department','Basic','Allowance','Bank','Account','EPF','SOCSO','Tax'],...list.map(s=>[s.no,s.name,s.nick||'',s.dept,s.basic,s.allowance,s.bank,s.acc,s.epf,s.socso,s.tax])],'MOVE payroll staff list '+today())}
function payEdit(id){const s=D.staff.find(x=>x.id===id);
  modal(`<h2>${T('payEdit')}</h2><p class="hint">${esc(s.no)} · ${esc(s.name)}</p><div class="grid" style="margin-top:12px">
  ${fld('pbasic',T('basic'),s.basic??0,'number','min="0" step="0.01"')}${fld('pallow',T('allowance'),s.allowance??0,'number','min="0" step="0.01"')}${fld('pbankn',T('bank'),s.bank)}${fld('pacc',T('acc'),s.acc)}</div>
  <div class="foot"><button class="ghost" data-x>${T('cancel')}</button><button id="psave">${T('save')}</button></div>`);
  $('psave').onclick=async()=>{if(await api('staffPayEdit',{id,basic:v('pbasic'),allowance:v('pallow'),bank:v('pbankn'),acc:v('pacc')})){M.classList.remove('on');toast(T('t_saved'));MD=null;load()}}}

/* ---------- leave ---------- */
function vLeave(){
  const list=D.leaves.filter(l=>(l.from.slice(0,4)===st.lyear||l.to.slice(0,4)===st.lyear||l.status==='pending')&&(!st.lstatus||l.status===st.lstatus)&&(!st.ltype||l.type===st.ltype));
  const years=[...new Set([today().slice(0,4),...D.leaves.map(l=>l.from.slice(0,4))])].sort().reverse();
  view(`<div class="phead"><h2>${T('s_records')}</h2><button id="lvAdd">${T('newLeave')}</button></div>
  <div class="row" style="margin-bottom:12px"><div><select id="lyear">${opts(years,st.lyear)}</select></div><div><select id="lstat"><option value="">${T('all')} · ${T('status')}</option>${opts(['pending','approved','rejected','cancelled'],st.lstatus,x=>T('lst_'+x))}</select></div>
  <div><select id="ltype"><option value="">${T('all')} · ${T('type')}</option>${opts(LT,st.ltype,x=>T('lt_'+x))}</select></div></div>
  ${list.length?leaveRows(list,1):empty()}`);
  $('lvAdd').onclick=()=>leaveForm();
}
function vBal(){
  const y=st.lyear,list=D.staff.filter(s=>activeOn(s,y+'-12-31')||activeOn(s,y+'-01-01'));
  const years=[...new Set([today().slice(0,4),...D.leaves.map(l=>l.from.slice(0,4))])].sort().reverse();
  view(`<div class="phead"><h2>${T('s_bal')} ${y}</h2><div class="acts"><select id="lyear" style="width:auto">${opts(years,y)}</select><button class="ghost" id="balXl">${T('excel')}</button></div></div>
  <div class="scroll"><table class="stack"><thead><tr><th>${T('name')}</th>${['AL','SL','HL'].map(k=>`<th class="n">${T('lt_'+k)} ${T('left')}</th>`).join('')}<th class="n">${T('lt_UL')}</th><th class="n">${T('lt_ML')}/${T('lt_PL')}</th></tr></thead><tbody>
  ${list.map(s=>`<tr data-staff="${s.id}" style="cursor:pointer"><td><b>${esc(s.name)}</b> <span class="hint">${esc(s.no)}</span></td>${['AL','SL','HL'].map(k=>{const e=entitled(s,k,y),u=takenOf(s.id,k,y);return `<td class="n ${e-u<0?'neg':''}">${e-u} / ${e}</td>`}).join('')}
  <td class="n">${takenOf(s.id,'UL',y)}</td><td class="n">${takenOf(s.id,'ML',y)+takenOf(s.id,'PL',y)}</td></tr>`).join('')}</tbody></table></div><p class="note">${T('eaNote')}</p>`);
  $('balXl').onclick=()=>xlsx([['Staff no','Name','Annual entitled','Annual taken','Sick entitled','Sick taken','Hospitalisation taken','Unpaid taken'],...list.map(s=>[s.no,s.name,entitled(s,'AL',y),takenOf(s.id,'AL',y),entitled(s,'SL',y),takenOf(s.id,'SL',y),takenOf(s.id,'HL',y),takenOf(s.id,'UL',y)])],'MOVE leave balances '+y);
}
function leaveForm(){
  const people=D.staff.filter(s=>s.status!=='resigned');
  modal(`<h2>${T('newLeave')}</h2><div class="grid" style="margin-top:12px">
  <div style="grid-column:1/-1"><label for="lsid">${T('name')} *</label><select id="lsid">${people.map(s=>`<option value="${s.id}">${esc(s.no)} · ${esc(s.name)}</option>`).join('')}</select></div>
  ${sel('ltp',T('type'),LT,'AL',x=>T('lt_'+x))}${fld('lfrom',T('from'),today(),'date')}${fld('lto',T('to'),today(),'date')}${fld('ldays',T('days'),1,'number','min="0.5" step="0.5"')}
  <div style="align-self:end"><label><input type="checkbox" id="lhalf"> ${T('halfDay')}</label></div></div>
  <p class="hint" id="linfo"></p>
  <div style="margin-top:12px"><label for="lreason">${T('reason')}</label><input id="lreason"></div>
  ${can('leave_ok')?`<p style="margin-top:12px"><label><input type="checkbox" id="ldirect" checked> ${T('directOk')}</label></p>`:''}
  <div class="foot"><button class="ghost" data-x>${T('cancel')}</button><button id="lsave">${T('save')}</button></div>`);
  const upd=()=>{const f=v('lfrom');if($('lhalf').checked){$('lto').value=f;$('ldays').value=0.5}const t=v('lto');if(!f||!t||t<f){$('linfo').textContent='';return}
    const wd=workDays(f,t);if(!$('lhalf').checked&&!$('ldays').dataset.touched)$('ldays').value=Math.max(wd,1);
    const s=staffOf(+v('lsid')),k=v('ltp'),y=f.slice(0,4),e=entitled(s,k,y);let msg=T('workDays',{n:wd});
    if(e!=null){const left=e-takenOf(s.id,k,y);msg+=' · '+T('left')+': '+left;if(Number($('ldays').value)>left)msg+=' — '+T('balWarn',{n:left,t:T('lt_'+k)})}
    $('linfo').textContent=msg};
  ['lsid','ltp','lfrom','lto','lhalf'].forEach(i=>$(i).addEventListener('change',()=>{if(i==='lfrom'&&v('lto')<v('lfrom'))$('lto').value=v('lfrom');if(i!=='lsid'&&i!=='ltp')delete $('ldays').dataset.touched;upd()}));$('ldays').addEventListener('input',()=>{$('ldays').dataset.touched=1;upd()});upd();
  $('lsave').onclick=async()=>{const r=await api('leaveSave',{sid:+v('lsid'),type:v('ltp'),from:v('lfrom'),to:v('lto'),days:Number(v('ldays')),reason:v('lreason'),direct:$('ldirect')?$('ldirect').checked:false});
    if(r){M.classList.remove('on');toast(T('t_saved'));load()}};
}

/* ---------- attendance ---------- */
function autoStatus(s,d,row){
  if(row)return row.status;
  if(onLeave(s.id,d))return 'leave';if(isHol(d))return 'ph';if(isRest(d))return 'off';return 'present'}
function lateOf(tin){const w=D.work;if(!tin)return false;const [h,m]=(w.start||'09:00').split(':').map(Number);const [a,b]=tin.split(':').map(Number);return a*60+b>h*60+m+(Number(w.grace)||0)}
async function vAttDay(){
  const d=st.aday,m=d.slice(0,7);view(`<p class="empty">${T('loading')}</p>`);
  if(!MD||MD.month!==m)await loadMonth(m);if(tab!=='att')return;
  const locked=MD.run?.status==='locked'||!can('att');
  const people=D.staff.filter(s=>activeOn(s,d));
  const rows=Object.fromEntries(MD.att.filter(a=>a.date===d).map(a=>[a.sid,a]));
  const h=isHol(d);
  view(`<div class="phead"><h2>${T('s_day')}</h2><div class="acts"><button class="ghost sm" id="aprev">‹</button><input type="date" id="aday" value="${d}" style="width:auto"><button class="ghost sm" id="anext">›</button></div></div>
  ${h?`<p class="note">${T('holiday',{n:esc(h.name)})}</p>`:isRest(d)?`<p class="note">${T('restDay')}</p>`:''}
  ${MD.run?.status==='locked'?`<p class="note">${T('lockedMonth')}</p>`:''}
  <p class="hint" style="margin-bottom:10px">${T('autoNote',{t:esc(D.work.start||'09:00'),g:D.work.grace??10})}</p>
  ${people.length?`<div class="scroll"><table class="att"><thead><tr><th>${T('name')}</th><th>${T('in')}</th><th>${T('out')}</th><th>${T('status')}</th><th class="n">${T('otN')}</th><th class="n">${T('otR')}</th><th class="n">${T('otP')}</th><th>${T('note')}</th></tr></thead><tbody>
  ${people.map(s=>{const r=rows[s.id],stt=autoStatus(s,d,r),l=onLeave(s.id,d);const dis=locked?'disabled':'';
  return `<tr data-row="${s.id}" class="${locked?'locked':''}"><td><b>${esc(s.name)}</b><div class="hint">${esc(s.no)} · ${esc(s.dept)}${l?' · '+T('lt_'+l.type):''}</div></td>
  <td><input class="t" type="time" data-f="in" value="${r?.in||''}" ${dis}></td><td><input class="t" type="time" data-f="out" value="${r?.out||''}" ${dis}></td>
  <td><select data-f="status" ${dis}>${opts(ATT,stt,x=>T('at_'+x))}</select>${r?'':'<div class="hint">·</div>'}</td>
  <td><input class="h" type="number" min="0" max="24" step="0.5" data-f="otN" value="${r?.otN||''}" ${dis}></td><td><input class="h" type="number" min="0" max="24" step="0.5" data-f="otR" value="${r?.otR||''}" ${dis}></td>
  <td><input class="h" type="number" min="0" max="24" step="0.5" data-f="otP" value="${r?.otP||''}" ${dis}></td><td><input data-f="note" value="${esc(r?.note||'')}" ${dis} style="min-width:120px"></td></tr>`}).join('')}</tbody></table></div>
  ${locked?'':`<div class="foot" style="justify-content:flex-start"><button id="asave">${T('saveDay')}</button></div>`}`:empty()}`);
  $('aday').onchange=e=>{if(e.target.value){st.aday=e.target.value;vAttDay()}};
  $('aprev').onclick=()=>{st.aday=addD(st.aday,-1);vAttDay()};$('anext').onclick=()=>{st.aday=addD(st.aday,1);vAttDay()};
  $('view').querySelectorAll('input[data-f="in"]').forEach(i=>i.addEventListener('change',()=>{const tr=i.closest('tr'),s=tr.querySelector('[data-f="status"]');
    if(['present','late'].includes(s.value))s.value=lateOf(i.value)?'late':'present'}));
  if($('asave'))$('asave').onclick=async()=>{const out=[...$('view').querySelectorAll('tr[data-row]')].map(tr=>{const g=f=>tr.querySelector(`[data-f="${f}"]`).value;
    return {sid:+tr.dataset.row,date:d,in:g('in'),out:g('out'),status:g('status'),otN:g('otN'),otR:g('otR'),otP:g('otP'),note:g('note')}});
    const r=await api('attSave',{rows:out});if(r){toast(T('t_saved'));await loadMonth(m);vAttDay()}};
}
async function vAttMonth(){
  const m=st.amonth;view(`<p class="empty">${T('loading')}</p>`);
  if(!MD||MD.month!==m)await loadMonth(m);if(tab!=='att')return;
  const people=D.staff.filter(s=>activeOn(s,m+'-'+pad(dim(m)))||activeOn(s,m+'-01'));
  const sum=sid=>{const a=MD.att.filter(x=>x.sid===sid),c=k=>a.filter(x=>x.status===k).length;return {p:c('present'),l:c('late'),a:c('absent'),h:c('half'),lv:c('leave'),n:a.reduce((s,x)=>s+x.otN,0),r:a.reduce((s,x)=>s+x.otR,0),ph:a.reduce((s,x)=>s+x.otP,0),rec:a.length}};
  const rows=people.map(s=>({s,x:sum(s.id)}));
  view(`<div class="phead"><h2>${T('s_month')}</h2><div class="acts"><input type="month" id="amonth" value="${m}" style="width:auto"><button class="ghost" id="amXl">${T('excel')}</button></div></div>
  ${rows.length?`<div class="scroll"><table class="stack"><thead><tr><th>${T('name')}</th><th class="n">${T('at_present')}</th><th class="n">${T('at_late')}</th><th class="n">${T('at_absent')}</th><th class="n">${T('at_half')}</th><th class="n">${T('at_leave')}</th><th class="n">${T('otN')}</th><th class="n">${T('otR')}</th><th class="n">${T('otP')}</th></tr></thead><tbody>
  ${rows.map(({s,x})=>`<tr><td><b>${esc(s.name)}</b> <span class="hint">${esc(s.no)}</span></td><td class="n">${x.p}</td><td class="n ${x.l?'neg':''}">${x.l}</td><td class="n ${x.a?'neg':''}">${x.a}</td><td class="n">${x.h}</td><td class="n">${x.lv}</td><td class="n">${x.n}</td><td class="n">${x.r}</td><td class="n">${x.ph}</td></tr>`).join('')}</tbody></table></div>`:empty()}`);
  $('amonth').onchange=e=>{if(e.target.value){st.amonth=e.target.value;vAttMonth()}};
  $('amXl').onclick=()=>xlsx([['Staff no','Name','Present','Late','Absent','Half day','Leave','OT normal','OT rest day','OT public holiday'],...rows.map(({s,x})=>[s.no,s.name,x.p,x.l,x.a,x.h,x.lv,x.n,x.r,x.ph])],'MOVE attendance '+m);
}
let impRows=[];
function vImport(){
  view(`<div class="card"><h2>${T('s_import')}</h2><p class="hint">${T('impHint')}</p><textarea id="imp" style="min-height:180px;margin-top:10px;font-family:ui-monospace,monospace;font-size:13px" placeholder="MS-0002	2026-11-27	08:52	18:05"></textarea>
  <div class="foot" style="justify-content:flex-start"><button class="ghost" id="impPrev">${T('preview')}</button><button id="impGo" disabled>${T('importN',{n:0})}</button></div><div id="impOut"></div></div>`);
  $('impPrev').onclick=()=>{impRows=[];let bad=0;
    for(const line of $('imp').value.split(/\r?\n/)){if(!line.trim())continue;const c=line.split(/\t|,|;/).map(x=>x.trim());const s=byNo((c[0]||'').toUpperCase());
      let d=c[1]||'';const m=d.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);if(m)d=`${m[3]}-${pad(m[2])}-${pad(m[1])}`;
      const tm=x=>{const k=(x||'').match(/^(\d{1,2}):(\d{2})/);return k?pad(k[1])+':'+k[2]:''};
      if(!s||!/^\d{4}-\d{2}-\d{2}$/.test(d)){bad++;continue}
      const tin=tm(c[2]),tout=tm(c[3]);let status=onLeave(s.id,d)?'leave':!tin?(isHol(d)?'ph':isRest(d)?'off':'absent'):lateOf(tin)?'late':'present';
      impRows.push({sid:s.id,no:s.no,name:s.name,date:d,in:tin,out:tout,status,otN:Number(c[4])||0,otR:0,otP:0,note:''})}
    $('impGo').disabled=!impRows.length;$('impGo').textContent=T('importN',{n:impRows.length});
    $('impOut').innerHTML=(bad?`<p class="flag">${T('badRows',{n:bad})}</p>`:'')+(impRows.length?`<div class="scroll"><table><thead><tr><th>${T('staffNo')}</th><th>${T('name')}</th><th>${T('date')}</th><th>${T('in')}</th><th>${T('out')}</th><th>${T('status')}</th><th class="n">${T('otN')}</th></tr></thead><tbody>${impRows.slice(0,300).map(r=>`<tr><td class="code">${esc(r.no)}</td><td>${esc(r.name)}</td><td>${r.date}</td><td>${r.in}</td><td>${r.out}</td><td>${T('at_'+r.status)}</td><td class="n">${r.otN}</td></tr>`).join('')}</tbody></table></div>`:'')};
  $('impGo').onclick=async()=>{const r=await api('attSave',{rows:impRows.map(({no,name,...x})=>x),imported:true});if(r){toast(T('t_saved')+' · '+r.n);impRows=[];MD=null;vImport()}};
}

/* ---------- payroll ---------- */
async function vPay(){
  const m=st.pmonth;view(`<p class="empty">${T('loading')}</p>`);
  if(!MD||MD.month!==m)await loadMonth(m);if(tab!=='pay')return;
  const run=MD.run,S=MD.slips,lock=run?.status==='locked';
  const sum=k=>r2(S.reduce((a,x)=>a+(x[k]||0),0));
  const head=`<div class="phead"><h2>${T('s_pcalc')} · ${m} ${run?pill(lock?'posted':'draft',T('st_'+run.status)):''}</h2><div class="acts"><input type="month" id="pmonth" value="${m}" style="width:auto">
  ${!lock&&can('pay')?`<button ${run?'class="ghost"':''} id="pcalc">${T(run?'recalc':'calc')}</button>`:''}${run&&!lock&&can('pay_lock')&&S.length?`<button id="plock">${T('lock')}</button>`:''}${lock&&can('pay_unlock')?`<button class="danger" id="punlock">${T('unlock')}</button>`:''}</div></div>`;
  if(!run){view(head+`<div class="card"><p>${T('noRun')}</p><p class="hint">${T('calcHint')}</p></div><p class="note">${T('statNote')}</p>`);bindPay();return}
  const agencies=r2(sum('epfEe')+sum('epfEr')+sum('socsoEe')+sum('socsoEr')+sum('eisEe')+sum('eisEr')+sum('pcb'));
  view(head+`<div class="kpis"><div class="kpi"><span>${T('gross')}</span><b>RM ${fmt(sum('gross'))}</b></div><div class="kpi"><span>${T('toStaff')}</span><b>RM ${fmt(sum('net'))}</b></div>
  <div class="kpi"><span>${T('agencies')}</span><b>RM ${fmt(agencies)}</b></div><div class="kpi"><span>${T('costTot')}</span><b>RM ${fmt(sum('gross')+sum('epfEr')+sum('socsoEr')+sum('eisEr'))}</b></div></div>
  <div class="acts" style="justify-content:flex-start;margin-bottom:12px"><button class="ghost" id="pxl">${T('excel')}</button><button class="ghost" id="pbank">${T('bankList')}</button><button class="ghost" id="pall">${T('printAll')}</button></div>
  ${lock?'':`<p class="hint" style="margin-bottom:10px">${T('calcHint')}</p>`}
  <div class="scroll"><table class="stack"><thead><tr><th>${T('name')}</th><th class="n">${T('basic')}</th><th class="n">${T('otPay')}</th><th class="n">${T('gross')}</th><th class="n">${T('epfEe')}</th><th class="n">${T('socsoEe')}</th><th class="n">${T('eisEe')}</th><th class="n">${T('pcb')}</th><th class="n">${T('net')}</th><th class="n">${T('epfEr')}</th><th class="n">${T('socsoEr')}</th><th class="n">${T('eisEr')}</th><th></th></tr></thead><tbody>
  ${S.map(p=>`<tr><td class="k"><b>${esc(p.snap.name)}</b>${p.inputs.freelance?` ${pill('',T('ty_freelance'))}`:''}<div class="hint">${esc(p.snap.no)} · ${esc(p.snap.dept)}${p.inputs.days<p.inputs.dim?' · '+T('prorated',{d:p.inputs.days,m:p.inputs.dim}):''}</div></td><td class="n">${fmt(p.basic)}</td><td class="n">${fmt(p.ot)}</td><td class="n">${fmt(p.gross)}</td>
  <td class="n">${fmt(p.epfEe)}</td><td class="n">${fmt(p.socsoEe)}</td><td class="n">${fmt(p.eisEe)}</td><td class="n">${fmt(p.pcb)}</td><td class="n k"><b>${fmt(p.net)}</b></td><td class="n">${fmt(p.epfEr)}</td><td class="n">${fmt(p.socsoEr)}</td><td class="n">${fmt(p.eisEr)}</td>
  <td><div class="acts">${lock||!can('pay')?'':`<button class="sm ghost" data-sedit="${p.id}">${T('edit')}</button>`}<button class="sm ghost" data-slip="${p.id}">${T('slip')}</button></div></td></tr>`).join('')}
  <tr class="tot"><td>${T('total')} · ${S.length}</td><td class="n">${fmt(sum('basic'))}</td><td class="n">${fmt(sum('ot'))}</td><td class="n">${fmt(sum('gross'))}</td><td class="n">${fmt(sum('epfEe'))}</td><td class="n">${fmt(sum('socsoEe'))}</td><td class="n">${fmt(sum('eisEe'))}</td><td class="n">${fmt(sum('pcb'))}</td><td class="n">${fmt(sum('net'))}</td><td class="n">${fmt(sum('epfEr'))}</td><td class="n">${fmt(sum('socsoEr'))}</td><td class="n">${fmt(sum('eisEr'))}</td><td></td></tr></tbody></table></div>
  <p class="note">${T('statNote')}</p>`);
  bindPay();
  $('pxl').onclick=()=>xlsx([['Staff no','Name','Department','Basic','Allowance','OT','Bonus','Other add','Unpaid leave','Other deduction','Gross','EPF EE','SOCSO EE','EIS EE','PCB','Net','EPF ER','SOCSO ER','EIS ER','IC','EPF no','SOCSO no','Tax no'],
    ...S.map(p=>[p.snap.no,p.snap.name,p.snap.dept,p.basic,p.allowance,p.ot,p.bonus,p.otherAdd,-p.unpaid,-p.otherDed,p.gross,p.epfEe,p.socsoEe,p.eisEe,p.pcb,p.net,p.epfEr,p.socsoEr,p.eisEr,p.snap.ic,p.snap.epf,p.snap.socso,p.snap.tax])],'MOVE payroll '+m);
  $('pbank').onclick=()=>xlsx([['Name','IC','Bank','Account no','Net pay (RM)','Reference'],...S.map(p=>[p.snap.name,p.snap.ic,p.snap.bank,p.snap.acc,p.net,'SALARY '+m])],'MOVE bank list '+m);
  $('pall').onclick=()=>printSlips(S);
}
function bindPay(){
  $('pmonth').onchange=e=>{if(e.target.value){st.pmonth=e.target.value;vPay()}};
  if($('pcalc'))$('pcalc').onclick=async()=>{const r=await api('payRun',{month:st.pmonth});if(r){toast(T('t_saved')+' · '+r.n+(r.missing.length?' · '+T('missing',{n:r.missing.join(', ')}):''),r.missing.length>0);MD=null;await load()}};
  if($('plock'))$('plock').onclick=e=>{if(!e.target.dataset.ok){e.target.dataset.ok=1;e.target.textContent=T('delAsk');toast(T('lockAsk'));return}
    api('payLock',{month:st.pmonth}).then(r=>{if(r){toast(T('st_locked'));MD=null;load()}})};
  if($('punlock'))$('punlock').onclick=()=>{modal(`<h2>${T('unlock')} ${esc(st.pmonth)}</h2><div style="margin-top:12px">${fld('ureason',T('unlockReason'),'')}</div><div class="foot"><button class="ghost" data-x>${T('cancel')}</button><button class="danger" id="ugo">${T('unlock')}</button></div>`);
    $('ugo').onclick=async()=>{if(!v('ureason'))return toast(T('t_missing'),1);const r=await api('payUnlock',{month:st.pmonth,reason:v('ureason')});if(r){M.classList.remove('on');MD=null;load()}}};
}
function slipEdit(id){const p=MD.slips.find(x=>x.id===id),it=p.inputs.items||{};
  modal(`<h2>${T('editSlip')}</h2><p class="hint">${esc(p.snap.no)} · ${esc(p.snap.name)}</p><div class="grid" style="margin-top:12px">
  ${fld('eall',T('allowance'),it.allowance??p.allowance,'number','min="0" step="0.01"')}${fld('ebonus',T('bonus'),it.bonus||'','number','min="0" step="0.01"')}
  ${fld('eadd',T('otherAdd'),it.otherAdd||'','number','min="0" step="0.01"')}${fld('eaddl',T('label'),it.addLabel||'')}
  ${fld('eded',T('otherDed'),it.otherDed||'','number','min="0" step="0.01"')}${fld('ededl',T('label'),it.dedLabel||'')}
  ${fld('eul',T('unpaidDays'),it.unpaidDays??'','number','min="0" max="31" step="0.5"')}</div>
  <p class="hint">${T('lt_UL')}: ${p.inputs.unpaidFromLeave||0} · OT: ${p.inputs.ot?.normal||0} / ${p.inputs.ot?.rest||0} / ${p.inputs.ot?.ph||0} h</p>
  <div style="margin-top:12px">${fld('enote',T('note'),p.note||'')}</div>
  <div class="foot"><button class="ghost" data-x>${T('cancel')}</button><button id="esave">${T('save')}</button></div>`);
  $('esave').onclick=async()=>{const r=await api('slipEdit',{id,allowance:v('eall'),bonus:v('ebonus'),otherAdd:v('eadd'),addLabel:v('eaddl'),otherDed:v('eded'),dedLabel:v('ededl'),unpaidDays:v('eul'),note:v('enote')});
    if(r){M.classList.remove('on');toast(T('t_saved'));MD=null;vPay()}}}
function slipHtml(p){const c=D.company||{},s=p.snap,it=p.inputs.items||{},ln=(a,b)=>`<div class="ln"><span>${esc(a)}</span><span>${b}</span></div>`;
  const mon=new Date(MD.month+'-01T00:00:00Z').toLocaleString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
  return `<div class="slip"><div class="h"><div><b style="font-size:15px">${esc(c.name||'MOVE INDUSTRIAL TECHNOLOGY SDN BHD')}</b>${c.reg?`<div>${esc(c.reg)}</div>`:''}${c.address?`<div>${esc(c.address)}</div>`:''}</div><div style="text-align:right"><b style="font-size:15px">${p.inputs.freelance?'FREELANCE PAYMENT VOUCHER':'PAYSLIP'}</b><div>${mon}</div></div></div>
  <div class="meta"><div>Name: <b>${esc(s.name)}</b></div><div>Staff no: <b>${esc(s.no)}</b></div><div>Department: ${esc(s.dept)}</div><div>Position: ${esc(s.pos||'')}</div><div>IC / Passport: ${esc(s.ic||'')}</div><div>Bank: ${esc(s.bank||'')} ${esc(s.acc||'')}</div><div>EPF no: ${esc(s.epf||'')}</div><div>SOCSO no: ${esc(s.socso||'')}</div><div>Tax no: ${esc(s.tax||'')}</div></div>
  <div class="cols"><div><b>Earnings</b>${ln((p.inputs.freelance?'Freelance fee':'Basic salary')+(p.inputs.days<p.inputs.dim?` (${p.inputs.days}/${p.inputs.dim} days)`:''),fmt(p.basic))}${p.allowance?ln('Allowance',fmt(p.allowance)):''}${p.ot?ln(`Overtime (${p.inputs.ot.normal||0}/${p.inputs.ot.rest||0}/${p.inputs.ot.ph||0} h)`,fmt(p.ot)):''}${p.bonus?ln('Bonus / commission',fmt(p.bonus)):''}${p.otherAdd?ln(it.addLabel||'Other addition',fmt(p.otherAdd)):''}${p.unpaid?ln(`Unpaid leave (${p.unpaidDays} days)`,'-'+fmt(p.unpaid)):''}
  <div class="ln tot"><span>Gross pay</span><span>${fmt(p.gross)}</span></div></div>
  <div><b>Deductions</b>${p.inputs.freelance?'':ln('EPF',fmt(p.epfEe))+ln('SOCSO',fmt(p.socsoEe))+ln('EIS',fmt(p.eisEe))+ln('PCB (income tax)',fmt(p.pcb))}${p.otherDed?ln(it.dedLabel||'Other deduction',fmt(p.otherDed)):''}
  <div class="ln tot"><span>Total deductions</span><span>${fmt(p.epfEe+p.socsoEe+p.eisEe+p.pcb+p.otherDed)}</span></div></div></div>
  <div class="ln tot" style="font-size:15px;margin-top:14px"><span>NET PAY (RM)</span><span>${fmt(p.net)}</span></div>
  ${p.inputs.freelance?`<p style="margin-top:12px">Freelance engagement — no EPF, SOCSO, EIS or PCB is deducted. The recipient is responsible for declaring this income to LHDN.</p>`:`<div style="margin-top:12px"><b>Employer contributions</b>${ln('EPF',fmt(p.epfEr))}${ln('SOCSO',fmt(p.socsoEr))}${ln('EIS',fmt(p.eisEr))}</div>`}
  <p style="margin-top:18px;font-size:11px;color:#666">This is a computer-generated ${p.inputs.freelance?'payment voucher':'payslip'} by Move Industrial Technology Sdn Bhd. No signature is required.</p></div>`}
function printSlips(list){$('print').innerHTML=list.map(slipHtml).join('');window.print()}

/* ---------- users ---------- */
function vUsers(){const ma=me.role==='MA',hods=D.users.filter(u=>u.role==='HOD'&&u.on);
  const fl=u=>u.role==='MA'?'—':u.role==='HOD'?T('hodAll'):(u.funcs||[]).map(f=>T('fn_'+f)).join(' · ')||'—';
  view(`<div class="phead"><h2>${T(ma?'t_admin':'t_users')}</h2><button id="uAdd">${T('newUser')}</button></div><p class="hint" style="margin-bottom:12px">${T(ma?'adminHint':'subHint')}</p>
  <table class="stack"><thead><tr><th>${T('username')}</th><th>${T('name')}</th><th>${T('staffNo')}</th><th>${T('level')}</th><th>${T('funcs')}</th><th>${T('reportsTo')}</th><th>${T('status')}</th><th></th></tr></thead><tbody>
  ${D.users.map(u=>`<tr><td class="code">${esc(u.u)}</td><td>${esc(u.name)}${u.position?`<div class="hint">${esc(u.position)}</div>`:''}</td><td class="code">${esc(u.sid||'')}</td><td>${T('lv_'+u.role)}</td><td style="font-size:13px">${esc(fl(u))}</td><td>${esc(uname(u.to))}</td><td>${u.on?T('active'):pill('void',T('inactive'))}</td>
  <td><div class="acts">${u.mine?`<button class="sm ghost" data-uedit="${esc(u.u)}">${T('edit')}</button><button class="sm ghost" data-upw="${esc(u.u)}">${T('resetPw')}</button>`:''}</div></td></tr>`).join('')}</tbody></table>`);
  $('uAdd').onclick=()=>userForm(null,ma,hods)}
function userForm(u,ma,hods){const R=D.roles;
  const levels=ma?R.levels:R.levels.slice(1);
  const x=u?D.users.find(y=>y.u===u):{role:levels[ma?0:2]||levels[0],on:true};
  const used=new Set(D.users.filter(y=>y.u!==u&&y.sid).map(y=>y.sid));
  const people=D.staff.filter(s=>s.status!=='resigned'&&!used.has(s.no));
  const fbox=(lv,list)=>lv==='HOD'?`<p class="hint">${T('hodAll')}</p>`:`<div class="row" style="gap:10px 18px">${R.funcs.map(f=>`<label style="display:flex;gap:6px;align-items:center;color:var(--ink);margin:0"><input type="checkbox" data-fn="${f}" ${list.includes(f)?'checked':''}> ${T('fn_'+f)}</label>`).join('')}</div>`;
  modal(`<h2>${T(u?'editUser':'newUser')}</h2><div class="grid" style="margin-top:12px">${u?'':fld('nu',T('username')+' *','','text','autocapitalize="none"')}${fld('nn',T('name')+' *',x.name)}
  <div><label for="nsid">${T('sidUser')}</label><select id="nsid"><option value="">—</option>${people.map(s=>`<option value="${esc(s.no)}" ${s.no===x.sid?'selected':''}>${esc(s.no)} · ${esc(s.name)}</option>`).join('')}</select></div>
  ${fld('npos',T('pos'),x.position)}${sel('nl',T('level'),levels,x.role,y=>T('lv_'+y))}${ma?`<div id="ntoBox">${sel('nto',T('reportsTo'),['',...hods.map(h=>h.u)],x.to,y=>y?uname(y):'—')}</div>`:''}
  ${fld('nph',T('phone'),x.phone,'tel')}${fld('nem',T('email'),x.email,'email')}${u?sel('non',T('status'),['1','0'],x.on?'1':'0',y=>T(y==='1'?'active':'inactive')):fld('npw',T('setPw')+' *','','text','autocomplete="off"')}</div>
  <p class="hint">${T('sidUserHint')}</p>
  <div class="sec">${T('funcs')}</div><p class="hint" style="margin-bottom:8px">${T('funcsHint')}</p><div id="nfn">${fbox(x.role,u?(x.funcs||[]):R.defaults[x.role]||[])}</div>
  ${u?'':`<p class="hint">${T('pwHintNew')}</p>`}<div class="foot"><button class="ghost" data-x>${T('cancel')}</button><button id="nsave">${T('save')}</button></div>`,true);
  const tob=()=>{if($('ntoBox'))$('ntoBox').hidden=v('nl')==='HOD'};tob();
  $('nl').onchange=()=>{$('nfn').innerHTML=fbox(v('nl'),R.defaults[v('nl')]||[]);tob()};
  $('nsid').onchange=()=>{const s=byNo(v('nsid'));if(s&&!v('nn'))$('nn').value=s.name;if(s&&!v('npos'))$('npos').value=s.pos||''};
  $('nsave').onclick=async()=>{const funcs=[...$('nfn').querySelectorAll('[data-fn]:checked')].map(c=>c.dataset.fn);
    const b={u:u||v('nu'),name:v('nn'),sid:v('nsid'),position:v('npos'),level:v('nl'),to:ma&&v('nl')!=='HOD'?v('nto'):'',phone:v('nph'),email:v('nem'),funcs};
    const r=u?await api('userEdit',{...b,on:v('non')==='1'}):await api('userCreate',{...b,pw:$('npw').value});if(r){M.classList.remove('on');toast(T('t_saved'));load()}}}
function userPw(u){modal(`<h2>${T('resetPw')} · ${esc(u)}</h2><div style="margin-top:12px">${fld('rpw',T('setPw'),'','text','autocomplete="off"')}</div><p class="hint">${T('pwHintNew')}</p><div class="foot"><button class="ghost" data-x>${T('cancel')}</button><button id="rgo">${T('save')}</button></div>`);
  $('rgo').onclick=async()=>{if(await api('userReset',{u,pw:$('rpw').value})){M.classList.remove('on');toast(T('t_saved'))}}}

/* ---------- settings & audit ---------- */
function vSet(){const c=D.company,w=D.work;
  view(`<div class="card"><h2>${T('co')}</h2><div class="grid">${fld('cn',T('coName'),c.name)}${fld('cr',T('reg'),c.reg)}${fld('ca',T('address'),c.address)}${fld('ce',T('epfEmp'),c.epfEmployerNo)}${fld('cs',T('socsoEmp'),c.socsoEmployerNo)}${fld('ct',T('taxEmp'),c.taxEmployerNo)}</div></div>
  <div class="card"><h2>${T('workT')}</h2><div class="grid">${fld('ws',T('wStart'),w.start,'time')}${fld('we',T('wEnd'),w.end,'time')}${fld('wg',T('grace'),w.grace,'number','min="0" max="120"')}${fld('wd',T('divisor'),w.dayDivisor,'number','min="20" max="31"')}${fld('wh',T('dayHours'),w.dayHours,'number','min="1" max="12" step="0.5"')}</div>
  <div style="margin-top:12px"><label>${T('otRates')}</label><div class="row"><div><input id="o1" type="number" step="0.5" value="${w.otNormal}"></div><div><input id="o2" type="number" step="0.5" value="${w.otRest}"></div><div><input id="o3" type="number" step="0.5" value="${w.otPh}"></div></div></div>
  <div style="margin-top:12px"><label>${T('restDays')}</label><div class="row" style="gap:14px">${T('dow').map((d,i)=>`<label style="display:flex;gap:6px;align-items:center;color:var(--ink)"><input type="checkbox" data-rd="${i}" ${(w.restDays||[]).includes(i)?'checked':''}> ${d}</label>`).join('')}</div></div>
  <div class="foot" style="justify-content:flex-start"><button id="setSave">${T('save')}</button></div></div>
  ${me.role==='MA'?`<div class="card"><h2>${T('accessT')}</h2><label style="display:flex;gap:10px;align-items:flex-start;color:var(--ink);margin-top:6px"><input type="checkbox" id="hodEdit" ${D.hodStaffEdit?'checked':''} style="width:auto;margin-top:3px"> <span><b>${T('hodEditT')}</b><br><span class="hint">${T('hodEditHint')}</span></span></label></div>`:''}
  <div class="card"><h2>${T('hol')}</h2><p class="hint" style="margin-bottom:10px">${T('holHint')}</p><div class="row"><div>${fld('hd',T('date'),'','date')}</div><div style="flex:2 1 220px">${fld('hn',T('name'),'')}</div><div style="flex:0 0 auto"><button id="hadd">${T('addHol')}</button></div></div>
  ${D.holidays.length?`<table style="margin-top:12px"><tbody>${D.holidays.slice().reverse().map(h=>`<tr><td>${h.date} · ${T('dow')[dow(h.date)]}</td><td>${esc(h.name)}</td><td><div class="acts"><button class="sm ghost" data-hdel="${h.date}">×</button></div></td></tr>`).join('')}</tbody></table>`:''}</div>`);
  $('setSave').onclick=async()=>{const r=await api('settingsSave',{company:{name:v('cn'),reg:v('cr'),address:v('ca'),epfEmployerNo:v('ce'),socsoEmployerNo:v('cs'),taxEmployerNo:v('ct')},
    work:{start:v('ws'),end:v('we'),grace:v('wg'),dayDivisor:v('wd'),dayHours:v('wh'),otNormal:v('o1'),otRest:v('o2'),otPh:v('o3'),restDays:[...$('view').querySelectorAll('[data-rd]:checked')].map(x=>+x.dataset.rd)}});if(r){toast(T('t_saved'));load()}};
  if($('hodEdit'))$('hodEdit').onchange=async e=>{const on=e.target.checked;if(await api('accessSave',{hodStaffEdit:on})){toast(T(on?'hodOnT':'hodOffT'));load()}else e.target.checked=!on};
  $('hadd').onclick=async()=>{if(await api('holidaySave',{date:v('hd'),name:v('hn')}))load()}}
function vAudit(){view(D.audit.length?`<table class="stack"><thead><tr><th>${T('when')}</th><th>${T('who')}</th><th>${T('action')}</th><th>${T('detail')}</th></tr></thead><tbody>${D.audit.map(a=>`<tr><td style="white-space:nowrap">${a.at}</td><td>${esc(uname(a.who))}</td><td>${esc(a.action)}</td><td>${esc(a.detail)}</td></tr>`).join('')}</tbody></table>`:empty())}

/* ---------- excel ---------- */
function xlsx(rows,name){if(!window.XLSX)return toast(T('t_retry'),1);const ws=XLSX.utils.aoa_to_sheet(rows),wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Sheet1');XLSX.writeFile(wb,name+'.xlsx')}

/* ---------- events ---------- */
document.addEventListener('click',async e=>{const b=e.target.closest('button,[data-staff]');if(!b)return;const d=b.dataset;
  if('x' in d)return shut();
  if(d.sub){sub[tab]=d.sub;return render()}
  if(d.staff&&!e.target.closest('button'))return staffView(+d.staff);
  if(d.stv)return staffView(+d.stv);
  if(d.ste)return pwGate(+d.ste);
  if(d.std)return pwGate(+d.std,1);
  if(d.ppay)return payEdit(+d.ppay);
  if(d.ropen)return staffForm(+d.ropen);
  if(d.rno)return regReject(+d.rno);
  if(d.rok){b.disabled=true;const r=await api('staffApprove',{id:+d.rok});b.disabled=false;if(r){M.classList.remove('on');toast(T('regOk',{no:r.no}));await load();cPwShow({...r,cNo:r.no})}return}
  if(d.creset){if(!d.ok){d.ok=1;b.textContent=T('cResetAsk',{no:d.cno});return}const r=await api('cReset',{id:+d.creset});if(r)cPwShow({...r,reset:1});return}
  if(d.rdel){if(!d.ok){d.ok=1;b.textContent=T('delAsk');return}if(await api('staffDelete',{id:+d.rdel})){toast(T('t_saved'));load()}return}
  if(d.lok||d.lno){if(await api('leaveDecide',{id:+(d.lok||d.lno),ok:!!d.lok})){toast(T(d.lok?'lst_approved':'lst_rejected'));load()}return}
  if(d.lcx){if(!d.ok){d.ok=1;b.textContent=T('delAsk');return}if(await api('leaveCancel',{id:+d.lcx})){toast(T('lst_cancelled'));MD=null;load()}return}
  if(d.sedit)return slipEdit(+d.sedit);
  if(d.slip){const p=MD.slips.find(x=>x.id===+d.slip);modal(slipHtml(p)+`<div class="foot"><button class="ghost" data-x>${T('close')}</button><button id="sprint">${T('print')}</button></div>`,true);$('sprint').onclick=()=>printSlips([p]);return}
  if(d.uedit)return userForm(d.uedit,me.role==='MA',D.users.filter(u=>u.role==='HOD'&&u.on));
  if(d.upw)return userPw(d.upw);
  if(d.hdel){if(!d.ok){d.ok=1;b.textContent=T('delAsk');return}if(await api('holidayDel',{date:d.hdel}))load();return}
});
$('main').addEventListener('input',e=>{if(e.target.id==='stq'){st.q=e.target.value;const p=e.target.selectionStart;render();const q=$('stq');q.focus();try{q.setSelectionRange(p,p)}catch(x){}}});
$('main').addEventListener('change',e=>{const i=e.target.id;
  if(i==='stdept'){st.dept=e.target.value;render()}if(i==='ststat'){st.status=e.target.value;render()}
  if(i==='lyear'){st.lyear=e.target.value;render()}if(i==='lstat'){st.lstatus=e.target.value;render()}if(i==='ltype'){st.ltype=e.target.value;render()}});
$('nav').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;render();window.scrollTo(0,0)}});
const setLang=()=>{lang=lang==='en'?'zh':'en';try{localStorage.setItem('mhr-lang',lang)}catch(x){}document.documentElement.lang=lang==='en'?'en':'zh';enter()};
$('langBtn').onclick=setLang;$('llang').onclick=setLang;
$('themeBtn').onclick=()=>{const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;r.dataset.theme=dark?'light':'dark';try{localStorage.setItem('move-theme',r.dataset.theme)}catch(x){}};
$('pwBtn').onclick=()=>pwForm(false);
$('menuBtn').onclick=()=>$('app').querySelector('.top').classList.toggle('menu');
document.querySelector('.top .who').addEventListener('click',e=>{if(e.target.closest('.tbtn'))e.currentTarget.closest('.top').classList.remove('menu')});
$('logout').onclick=async()=>{await fetch('/api/logout',{method:'POST'});me=null;D=null;MD=null;enter()};
$('lform').addEventListener('submit',async e=>{e.preventDefault();$('lerr').textContent='';const r=await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({username:$('lu').value,password:$('lp').value})});
  if(!r.ok){const j=await r.json().catch(()=>({}));$('lerr').textContent=T(j.error||'badLogin');return}$('lp').value='';await load()});
document.documentElement.lang=lang==='en'?'en':'zh';
load();
}
