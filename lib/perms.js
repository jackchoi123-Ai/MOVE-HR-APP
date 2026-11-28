// HR department only. Three levels (users.role):
//   MA    Master Admin — everything, creates HR HOD and HR Executive accounts, unlocks a locked payroll
//   HOD   HR Head of Department — approves leave, locks payroll, edits salary & bank details, settings, creates HR Executives under them
//   EXEC  HR Executive — keeps staff records, records leave (goes to HOD for approval), attendance, prepares the payroll draft
// Job titles (users.position) are free text.
export const LEVELS = ['HOD', 'EXEC'];
const ALL = ['staff', 'pay_edit', 'leave', 'leave_ok', 'att', 'pay', 'pay_lock', 'pay_unlock', 'settings', 'users', 'admin', 'audit', 'sync'];
const BY = {
  HOD: ['staff', 'pay_edit', 'leave', 'leave_ok', 'att', 'pay', 'pay_lock', 'settings', 'users', 'audit', 'sync'],
  EXEC: ['staff', 'leave', 'att', 'pay', 'sync'],
};
export function permsOf(u) {
  if (!u) return [];
  if (u.role === 'MA') return ALL;
  return BY[u.role] || [];
}
export const can = (u, p) => !!u && (u.perms || []).includes(p);
// Master Admin manages anyone but themselves; a HOD manages only the Executives reporting to them
export const canManage = (me, t) => !!t && t.username !== me.username && t.role !== 'MA' &&
  (me.role === 'MA' || (me.role === 'HOD' && t.reports_to === me.username && t.role === 'EXEC'));
