// Malaysian statutory payroll for one employee and one month.
//   EPF   Third Schedule bands (RM20 up to RM5,000, RM100 up to RM20,000, exact above), rounded up to the next ringgit.
//         Malaysian / PR under 60: employee 11%, employer 13% (wages ≤ RM5,000) or 12%. Age 60+: employee 0%, employer 4%.
//         Foreign worker: 2% / 2%. EPF is charged on wages excluding overtime.
//   SOCSO Act 4, RM100 bands to the RM6,000 ceiling, contribution on the band's mid-point, rounded up to 5 sen.
//         First category (under 60): employer 1.75%, employee 0.5%. Age 60+ and foreign workers: employer 1.25% (employment injury only).
//   EIS   0.2% / 0.2% on the same band mid-point; not for age 60+ or foreign workers.
//   PCB   LHDN computerised calculation (normal remuneration + additional remuneration such as bonus), using year-to-date
//         figures from this year's locked payslips. Reliefs: individual RM9,000, spouse RM4,000 (category 2), RM2,000 per child,
//         EPF up to RM4,000 a year. Less than RM10 is not deducted.
// Check the first real run against KWSP, PERKESO and the LHDN e-PCB calculator before paying salaries.
const r2 = x => Math.round((x + Number.EPSILON) * 100) / 100;
const up5 = x => Math.ceil(r2(x) * 20 - 1e-9) / 20;
const ceilRM = x => Math.ceil(r2(x) - 1e-9);

export function ageAt(dob, ym) {
  if (!dob) return null;
  const [y, m] = ym.split('-').map(Number), d = new Date(dob);
  let a = y - d.getFullYear();
  if (m < d.getMonth() + 1) a--;
  return a;
}

export function epf(wage, nat, age) {
  if (wage <= 10) return { ee: 0, er: 0 };
  let ree = 0.11, rer = wage <= 5000 ? 0.13 : 0.12;
  if (nat === 'FW') { ree = 0.02; rer = 0.02; }
  else if (age != null && age >= 60) { ree = 0; rer = 0.04; }
  const base = wage <= 5000 ? Math.ceil(wage / 20) * 20 : wage <= 20000 ? Math.ceil(wage / 100) * 100 : wage;
  return { ee: ceilRM(base * ree) || 0, er: ceilRM(base * rer) || 0 };
}

function socsoBase(wage) {
  if (wage <= 0) return 0;
  if (wage <= 30) return 20;
  if (wage <= 50) return 40;
  if (wage <= 70) return 60;
  if (wage <= 100) return 85;
  const upper = Math.min(Math.ceil(wage / 100) * 100, 6000);
  return upper - 50;
}
export function socso(wage, nat, age) {
  const b = socsoBase(wage);
  if (!b) return { ee: 0, er: 0, eisEe: 0, eisEr: 0 };
  const senior = age != null && age >= 60;
  if (nat === 'FW' || senior) return { ee: 0, er: up5(b * 0.0125), eisEe: 0, eisEr: 0 };
  const eis = up5(b * 0.002);
  return { ee: up5(b * 0.005), er: up5(b * 0.0175), eisEe: eis, eisEr: eis };
}

// Tax schedule (M, R, B) for chargeable income P. B already includes the RM400 / RM800 rebate where P ≤ 35,000.
function band(P, cat) {
  const T = [
    [5000, 0, 0, 0], [20000, 5000, 0.01, -400], [35000, 20000, 0.03, -250], [50000, 35000, 0.06, 600], [70000, 50000, 0.11, 1500],
    [100000, 70000, 0.19, 3700], [400000, 100000, 0.25, 9400], [600000, 400000, 0.26, 84400], [2000000, 600000, 0.28, 136400], [Infinity, 2000000, 0.30, 528400],
  ];
  const row = T.find(t => P <= t[0]);
  if (row[2] === 0) return 0;
  let B = row[3];
  if (cat === 2 && P <= 35000) B -= 400;
  return (P - row[1]) * row[2] + B;
}

export function pcb({ y1, k1, yt = 0, kt = 0, month, ytd = {}, marital, children, nat }) {
  const m = Number(month.slice(5, 7)), n = 12 - m;
  const cat = marital === 'married_nw' ? 2 : 1;
  const D = 9000, S = cat === 2 ? 4000 : 0, QC = marital === 'single' ? 0 : 2000 * (children || 0);
  const Y = ytd.gross || 0, X = ytd.pcb || 0;
  const K = Math.min(ytd.epf || 0, 4000);
  const K1 = Math.min(k1, Math.max(0, 4000 - K));
  const K2 = n > 0 ? Math.min(K1, Math.max(0, (4000 - K - K1) / n)) : 0;
  const P = (Y - K) + (y1 - K1) + (y1 - K2) * n - (D + S + QC);
  const tax = P > 0 ? band(P, cat) : 0;
  let mtd = Math.max(0, (tax - X) / (n + 1));
  mtd = up5(mtd);
  let add = 0;
  if (yt > 0) {
    const Kt = Math.min(kt, Math.max(0, 4000 - K - K1 - K2 * n));
    const Pt = P + (yt - Kt);
    const taxT = Pt > 0 ? band(Pt, cat) : 0;
    add = up5(Math.max(0, taxT - X - mtd * (n + 1)));
  }
  const total = r2(mtd + add);
  return total < 10 ? 0 : total;
}

// inputs: staff row, month 'YYYY-MM', work settings, attendance totals, unpaid days, manual items, ytd
export function computeSlip({ s, month, work, ot = {}, unpaidDays = 0, items = {}, ytd = {} }) {
  if (/^MIT-F/.test(s.staff_no || '') || s.emp_type === 'freelance') return freelanceSlip({ s, month, items });
  const [y, m] = month.split('-').map(Number);
  const dim = new Date(y, m, 0).getDate();
  const start = `${month}-01`, end = `${month}-${String(dim).padStart(2, '0')}`;
  const iso = v => (v ? (v instanceof Date ? `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, '0')}-${String(v.getDate()).padStart(2, '0')}` : String(v).slice(0, 10)) : null);
  const jd = iso(s.join_date), ed = iso(s.end_date);
  const from = jd && jd > start ? jd : start, to = ed && ed < end ? ed : end;
  const days = Math.max(0, (Date.parse(to) - Date.parse(from)) / 864e5 + 1);
  const full = Number(s.basic) || 0;
  const basic = days >= dim ? full : r2(full * days / dim);
  const allowance = items.allowance != null ? Number(items.allowance) : Number(s.allowance) || 0;
  const div = Number(work.dayDivisor) || 26, hrs = Number(work.dayHours) || 8;
  const hourly = full / div / hrs;
  const otPay = r2(hourly * ((ot.normal || 0) * (work.otNormal || 1.5) + (ot.rest || 0) * (work.otRest || 2) + (ot.ph || 0) * (work.otPh || 3)));
  const unpaidDed = r2(full / div * unpaidDays);
  const bonus = Number(items.bonus) || 0, otherAdd = Number(items.otherAdd) || 0, otherDed = Number(items.otherDed) || 0;
  const normal = r2(basic + allowance + otherAdd - unpaidDed);
  const gross = r2(normal + otPay + bonus);
  const age = ageAt(s.dob, month), nat = s.nationality;
  const e = epf(r2(normal + bonus), nat, age);
  const eN = epf(normal, nat, age);
  const so = socso(r2(normal + otPay), nat, age);
  const tax = pcb({ y1: r2(normal + otPay), k1: eN.ee, yt: bonus, kt: r2(e.ee - eN.ee), month, ytd, marital: s.marital, children: s.children, nat });
  const net = r2(gross - e.ee - so.ee - so.eisEe - tax - otherDed);
  return {
    basic, allowance, ot_pay: otPay, bonus, other_add: otherAdd, unpaid_days: unpaidDays, unpaid_ded: unpaidDed, other_ded: otherDed,
    gross, epf_ee: e.ee, epf_er: e.er, socso_ee: so.ee, socso_er: so.er, eis_ee: so.eisEe, eis_er: so.eisEr, pcb: tax, net,
    inputs: { ot, days, dim, age, items },
  };
}

// Freelance (MIT-F…): a monthly fee plus commission / other items, paid in full — no EPF, SOCSO, EIS or PCB is deducted
// (they are not employees; the freelancer declares their own income tax). The fee is prorated in the month they start or stop.
function freelanceSlip({ s, month, items }) {
  const [y, m] = month.split('-').map(Number);
  const dim = new Date(y, m, 0).getDate();
  const start = `${month}-01`, end = `${month}-${String(dim).padStart(2, '0')}`;
  const iso = v => (v ? (v instanceof Date ? `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, '0')}-${String(v.getDate()).padStart(2, '0')}` : String(v).slice(0, 10)) : null);
  const jd = iso(s.join_date), ed = iso(s.end_date);
  const from = jd && jd > start ? jd : start, to = ed && ed < end ? ed : end;
  const days = Math.max(0, (Date.parse(to) - Date.parse(from)) / 864e5 + 1);
  const full = Number(s.basic) || 0;
  const basic = days >= dim ? full : r2(full * days / dim);
  const allowance = items.allowance != null ? Number(items.allowance) : Number(s.allowance) || 0;
  const bonus = Number(items.bonus) || 0, otherAdd = Number(items.otherAdd) || 0, otherDed = Number(items.otherDed) || 0;
  const gross = r2(basic + allowance + bonus + otherAdd);
  return {
    basic, allowance, ot_pay: 0, bonus, other_add: otherAdd, unpaid_days: 0, unpaid_ded: 0, other_ded: otherDed,
    gross, epf_ee: 0, epf_er: 0, socso_ee: 0, socso_er: 0, eis_ee: 0, eis_er: 0, pcb: 0, net: r2(gross - otherDed),
    inputs: { ot: {}, days, dim, items, freelance: true },
  };
}
