// Send email through Cloudflare Email Service (binding EMAIL in wrangler.jsonc).
// Returns false when no binding is available (e.g. on Vercel).
export const MAIL_FROM = () => process.env.MAIL_FROM || 'noreply@mit-move.app';

export async function sendMail({ to, subject, html, text }) {
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const email = getCloudflareContext().env?.EMAIL;
    if (!email) { console.error('[mail] no EMAIL binding - not sent'); return false; }
    await email.send({ from: { email: MAIL_FROM(), name: 'MOVE Systems' }, to, subject, html, text });
    return true;
  } catch (e) { console.error('[mail] send failed', e); return false; }
}

export const looksLikeEmail = s => !!s && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

export function newToken() {
  const b = new Uint8Array(32); crypto.getRandomValues(b);
  return Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
}
export async function hashToken(t) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return Array.from(new Uint8Array(d), x => x.toString(16).padStart(2, '0')).join('');
}

export function resetEmail(appName, name, link, minutes) {
  const subject = `${appName} · 重设密码 / Reset your password`;
  const text = `Hi ${name},\n\n有人申请重设你在 ${appName} 的密码。请在 ${minutes} 分钟内打开以下链接设定新密码：\nSomeone asked to reset your ${appName} password. Open this link within ${minutes} minutes to set a new one:\n\n${link}\n\n如果不是你本人申请，请忽略这封邮件。\nIf this wasn't you, ignore this email.\n\nMove Industrial Technology Sdn Bhd`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;color:#111"><p>Hi ${name},</p><p>有人申请重设你在 <b>${appName}</b> 的密码。请在 <b>${minutes} 分钟</b>内点下面的按钮设定新密码。<br><span style="color:#555">Someone asked to reset your ${appName} password. Use the button within ${minutes} minutes.</span></p><p style="margin:28px 0"><a href="${link}" style="background:#111;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none">重设密码 · Reset password</a></p><p style="font-size:12px;color:#666">如果不是你本人申请，请忽略这封邮件，你的密码不会改变。<br>If this wasn't you, ignore this email — your password stays the same.</p><p style="font-size:12px;color:#999">Move Industrial Technology Sdn Bhd</p></div>`;
  return { subject, html, text };
}
