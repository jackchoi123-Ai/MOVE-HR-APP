const pad = x => String(x).padStart(2, '0');
// date columns arrive as local-midnight Date objects
export const dd = v => (v == null ? null : v instanceof Date ? `${v.getFullYear()}-${pad(v.getMonth() + 1)}-${pad(v.getDate())}` : String(v).slice(0, 10));
export const ts = v => (v ? new Date(new Date(v).getTime() + 8 * 36e5).toISOString().slice(0, 16).replace('T', ' ') : null);
export const n = v => (v == null ? null : Number(v));
export const hm = v => (v ? String(v).slice(0, 5) : null);
export const myToday = () => new Date(Date.now() + 8 * 36e5).toISOString().slice(0, 10);

export const staffOut = (s, full) => {
  const o = {
    id: s.id, no: s.staff_no, name: s.name, nick: s.nickname, dept: s.dept, pos: s.position, to: s.reports_to, type: s.emp_type, status: s.status,
    join: dd(s.join_date), confirm: dd(s.confirm_date), end: dd(s.end_date), phone: s.phone, email: s.email,
    src: s.source, extUser: s.ext_user, extOn: s.ext_active, synced: ts(s.synced_at),
    nat: s.nationality, marital: s.marital, children: s.children, dob: dd(s.dob), gender: s.gender, al: s.al_days,
  };
  if (full) Object.assign(o, {
    ic: s.ic_no, address: s.address, emergency: s.emergency, basic: n(s.basic), allowance: n(s.allowance),
    bank: s.bank_name, acc: s.bank_acc, epf: s.epf_no, socso: s.socso_no, tax: s.tax_no, notes: s.notes,
    cScope: s.c_scope || null, cApps: s.c_apps || [], cApprove: !!s.c_approve, cEdit: !!s.c_edit,
    madeBy: s.created_by, okBy: s.approved_by, okAt: ts(s.approved_at),
  });
  return o;
};
export const slipOut = p => ({
  id: p.id, sid: p.staff_id, snap: p.snap, basic: n(p.basic), allowance: n(p.allowance), ot: n(p.ot_pay), bonus: n(p.bonus), otherAdd: n(p.other_add),
  unpaidDays: n(p.unpaid_days), unpaid: n(p.unpaid_ded), otherDed: n(p.other_ded), gross: n(p.gross),
  epfEe: n(p.epf_ee), epfEr: n(p.epf_er), socsoEe: n(p.socso_ee), socsoEr: n(p.socso_er), eisEe: n(p.eis_ee), eisEr: n(p.eis_er),
  pcb: n(p.pcb), net: n(p.net), inputs: p.inputs, note: p.note,
});
