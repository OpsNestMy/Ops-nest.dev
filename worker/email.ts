/**
 * Email delivery adapter.
 *
 * The rest of the codebase knows nothing about which provider sends the mail.
 * Swapping providers means editing this file only, no frontend change, no
 * route change. Secrets are read from the Cloudflare environment and never
 * reach the browser.
 */

export interface LeadPayload {
  name: string;
  /** Normalised, with a leading plus. */
  phone: string;
  /** Optional; empty string when not given. */
  email: string;
  business: string;
  trade: string;
  problem: string;
  /** Language of the page the lead came from. */
  lang: 'en' | 'ms';
  meta: {
    submittedAt: string;
    userAgent: string;
    country: string;
    referer: string;
  };
}

export interface EmailEnv {
  /** Provider selector. Defaults to whichever credentials are present. */
  EMAIL_PROVIDER?: 'resend' | 'webhook';

  /** Resend */
  RESEND_API_KEY?: string;

  /** Generic webhook (Zapier, Make, n8n, your own endpoint). */
  LEAD_WEBHOOK_URL?: string;
  LEAD_WEBHOOK_TOKEN?: string;

  /** Shared addressing. */
  LEAD_TO_EMAIL?: string;
  LEAD_FROM_EMAIL?: string;
}

// Unchanged from the live site on purpose: where leads already go.
const DEFAULT_TO = 'opsnest.my@gmail.com';
/** Resend's shared sender works before a domain is verified. */
const DEFAULT_FROM = 'OpsNest Website <onboarding@resend.dev>';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildSubject(lead: LeadPayload): string {
  return `New OpsNest enquiry: ${lead.business} (${lead.trade})`;
}

/** Click-to-chat link to reply to the lead on WhatsApp. */
export function replyLink(lead: LeadPayload): string {
  return `https://wa.me/${lead.phone.replace(/\D/g, '')}`;
}

export function buildText(lead: LeadPayload): string {
  return [
    'New enquiry from ops-nest.dev',
    '',
    `Name:          ${lead.name}`,
    `WhatsApp:      ${lead.phone}  (${replyLink(lead)})`,
    `Email:         ${lead.email || 'not given'}`,
    `Business:      ${lead.business}`,
    `Type:          ${lead.trade}`,
    `Page language: ${lead.lang === 'ms' ? 'Bahasa Malaysia' : 'English'}`,
    '',
    'What they want to stop doing by hand',
    '------------------------------------',
    lead.problem,
    '',
    '---',
    `Submitted:     ${lead.meta.submittedAt}`,
    `Country:       ${lead.meta.country}`,
    `Referer:       ${lead.meta.referer}`,
    `User agent:    ${lead.meta.userAgent}`,
  ].join('\n');
}

export function buildHtml(lead: LeadPayload): string {
  const row = (label: string, value: string) =>
    `<tr>
       <td style="padding:6px 16px 6px 0;color:#54625a;font-size:13px;white-space:nowrap;vertical-align:top">${label}</td>
       <td style="padding:6px 0;color:#17211d;font-size:14px">${escapeHtml(value) || 'not given'}</td>
     </tr>`;

  const block = (title: string, body: string) =>
    `<h2 style="margin:28px 0 8px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#174c3c">${title}</h2>
     <p style="margin:0;padding:14px 16px;background:#f4f7f5;border-radius:10px;color:#17211d;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(body)}</p>`;

  return `<!doctype html>
<html><body style="margin:0;padding:24px;background:#fafaf6;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">
  <div style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #dde5df;border-radius:16px;padding:28px">
    <p style="margin:0 0 4px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#2f745f">OpsNest</p>
    <h1 style="margin:0 0 20px;font-size:20px;color:#17211d">New enquiry from the website</h1>
    <table style="border-collapse:collapse;width:100%">
      ${row('Name', lead.name)}
      ${row('WhatsApp', lead.phone)}
      ${row('Email', lead.email)}
      ${row('Business', lead.business)}
      ${row('Type', lead.trade)}
      ${row('Language', lead.lang === 'ms' ? 'Bahasa Malaysia' : 'English')}
    </table>
    <p style="margin:20px 0 0"><a href="${replyLink(lead)}" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#174c3c;color:#fff;font-weight:600;text-decoration:none">Reply on WhatsApp</a></p>
    ${block('What they want to stop doing by hand', lead.problem)}
    <p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #eff4f0;color:#8b978f;font-size:12px;line-height:1.6">
      Submitted ${escapeHtml(lead.meta.submittedAt)} &middot; ${escapeHtml(lead.meta.country)}<br>
      ${lead.email ? `Reply to this email to reach ${escapeHtml(lead.name)}, or use WhatsApp.` : `No email given. Reply on WhatsApp.`}
    </p>
  </div>
</body></html>`;
}

async function sendWithResend(env: EmailEnv, lead: LeadPayload): Promise<void> {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.LEAD_FROM_EMAIL || DEFAULT_FROM,
      to: [env.LEAD_TO_EMAIL || DEFAULT_TO],
      ...(lead.email ? { reply_to: lead.email } : {}),
      subject: buildSubject(lead),
      text: buildText(lead),
      html: buildHtml(lead),
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`Resend responded ${response.status}: ${detail.slice(0, 300)}`);
  }
}

async function sendWithWebhook(env: EmailEnv, lead: LeadPayload): Promise<void> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (env.LEAD_WEBHOOK_TOKEN) {
    headers.Authorization = `Bearer ${env.LEAD_WEBHOOK_TOKEN}`;
  }

  const response = await fetch(env.LEAD_WEBHOOK_URL!, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      subject: buildSubject(lead),
      to: env.LEAD_TO_EMAIL || DEFAULT_TO,
      text: buildText(lead),
      lead,
    }),
  });

  if (!response.ok) {
    throw new Error(`Webhook responded ${response.status}`);
  }
}

export async function sendLead(env: EmailEnv, lead: LeadPayload): Promise<void> {
  const provider =
    env.EMAIL_PROVIDER ??
    (env.RESEND_API_KEY ? 'resend' : env.LEAD_WEBHOOK_URL ? 'webhook' : undefined);

  switch (provider) {
    case 'resend':
      if (!env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not set');
      return sendWithResend(env, lead);
    case 'webhook':
      if (!env.LEAD_WEBHOOK_URL) throw new Error('LEAD_WEBHOOK_URL is not set');
      return sendWithWebhook(env, lead);
    default:
      throw new Error(
        'No email provider configured. Set RESEND_API_KEY or LEAD_WEBHOOK_URL.'
      );
  }
}
