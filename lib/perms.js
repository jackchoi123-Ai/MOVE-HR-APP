// HR system users (users.role = level), highest first:
//   MA          Master Admin — everything; creates users at any level, incl. HOD; unlocks a locked payroll
//   HOD         HR Head of Department — sees Users; creates users at the levels below HOD and switches each one's functions on / off
//   MANAGER · SUPERVISOR · EXECUTIVE · ASSISTANT · INTERN — no Users tab; work with the functions their HOD gave them
// Job titles (users.position) are free text. users.funcs holds the functions chosen for that person;
// NULL means the default set for the level (DEFAULTS below).
export const LEVELS = ['HOD', 'MANAGER', 'SUPERVISOR', 'EXECUTIVE', 'ASSISTANT', 'INTERN'];
export const RANK = { MA: 0, HOD: 1, MANAGER: 2, SUPERVISOR: 3, EXECUTIVE: 4, ASSISTANT: 5, INTERN: 6 };

// Functions a HOD can switch on or off for the people under them
export const FUNCS = ['staff', 'pay_edit', 'leave', 'leave_ok', 'att', 'pay', 'pay_lock', 'settings', 'audit', 'sync'];
export const DEFAULTS = {
  HOD: FUNCS,
  MANAGER: ['staff', 'pay_edit', 'leave', 'leave_ok', 'att', 'pay', 'audit', 'sync'],
  SUPERVISOR: ['staff', 'leave', 'leave_ok', 'att'],
  EXECUTIVE: ['staff', 'leave', 'att', 'pay', 'sync'],
  ASSISTANT: ['staff', 'leave', 'att'],
  INTERN: ['att'],
};
const ALL = [...FUNCS, 'pay_unlock', 'users', 'admin'];

export function permsOf(u) {
  if (!u) return [];
  if (u.role === 'MA') return ALL;
  if (u.clevel) return [...FUNCS];   // C Level: every function to look at; what they may change is checked per action (C_APPROVE / C_NEVER)
  if (u.role === 'HOD') return [...FUNCS, 'users'];
  const chosen = Array.isArray(u.funcs) ? u.funcs : DEFAULTS[u.role] || [];
  return chosen.filter(p => FUNCS.includes(p));
}
export const can = (u, p) => !!u && (u.perms || []).includes(p);
export const below = (me, level) => RANK[level] != null && RANK[level] > RANK[me.role];
// Master Admin manages anyone but themselves; a HOD manages the users below HOD who report to them
export const canManage = (me, t) => !!t && t.username !== me.username && t.role !== 'MA' &&
  (me.role === 'MA' || (me.role === 'HOD' && t.reports_to === me.username && below(me, t.role)));
