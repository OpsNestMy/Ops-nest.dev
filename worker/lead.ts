/**
 * POST /api/lead, the only server-side surface on the site.
 *
 * API keys stay in the Cloudflare environment and never reach the browser.
 * Works with and without JavaScript: a fetch request gets JSON back, a plain
 * form post gets a redirect to the thank-you page in the visitor's language.
 */
import { sendLead, type EmailEnv, type LeadPayload } from './email';

export interface Env extends EmailEnv {
  /** Static site in ./dist, bound by wrangler.jsonc. */
  ASSETS: Fetcher;
  /** Optional: enables the Turnstile check when set (with the public key). */
  TURNSTILE_SECRET_KEY?: string;
  /** Optional: bind a KV namespace named RATE_LIMIT to throttle by IP. */
  RATE_LIMIT?: KVNamespace;
}

type Lang = 'en' | 'ms';

export const LIMITS = {
  name: 120,
  phone: 20,
  email: 200,
  business: 160,
  trade: 80,
  problem: 4000,
} as const;

/** Bots that fill the whole form still trip one of these. */
const MIN_FILL_MS = 2500;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_S = 3600;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
/** Digits, spaces, dashes, brackets and a leading plus; 8 to 15 digits. */
const PHONE_RE = /^\+?[0-9 ()-]{8,20}$/;

const MESSAGES: Record<Lang, Record<string, string>> = {
  en: {
    unreadable: 'That submission could not be read.',
    turnstile: 'The anti-spam check did not pass. Please try again.',
    rate: 'That is a lot of messages from one place. Please try again later, or WhatsApp us.',
    name: 'Please tell us your name.',
    phone: 'Please enter a phone number we can WhatsApp.',
    email: 'Please check the email address.',
    business: 'Please tell us your business name.',
    trade: 'Please choose the closest type of business.',
    problem: 'Please tell us what you would like to stop doing by hand.',
    tooLong: 'One of the fields is too long. Please shorten it.',
    delivery: 'We could not deliver that right now. Please try again shortly, or WhatsApp us.',
    failTitle: 'That did not send',
    failEmail: 'You can also email us at',
    failWhatsApp: 'or WhatsApp',
    back: 'Back to the form',
  },
  ms: {
    unreadable: 'Borang itu tidak dapat dibaca.',
    turnstile: 'Semakan anti-spam tidak lulus. Sila cuba lagi.',
    rate: 'Terlalu banyak mesej dari satu tempat. Sila cuba sebentar lagi, atau WhatsApp kami.',
    name: 'Sila beritahu nama anda.',
    phone: 'Sila masukkan nombor telefon yang boleh kami WhatsApp.',
    email: 'Sila semak alamat emel.',
    business: 'Sila beritahu nama perniagaan anda.',
    trade: 'Sila pilih jenis perniagaan yang paling hampir.',
    problem: 'Sila beritahu apa yang anda mahu berhenti buat secara manual.',
    tooLong: 'Salah satu ruangan terlalu panjang. Sila pendekkan.',
    delivery: 'Kami tidak dapat menghantarnya sekarang. Sila cuba sebentar lagi, atau WhatsApp kami.',
    failTitle: 'Mesej tidak dihantar',
    failEmail: 'Anda juga boleh emel kami di',
    failWhatsApp: 'atau WhatsApp',
    back: 'Kembali ke borang',
  },
};

const CONTACT = {
  email: 'hello@ops-nest.dev',
  phoneDisplay: '+60 17-545 2345',
  wa: 'https://wa.me/60175452345',
};

type Fields = Record<string, string>;

function wantsJson(request: Request): boolean {
  return (request.headers.get('Accept') || '').includes('application/json');
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** No-JS failure: a small readable page in the visitor's language. */
function htmlError(lang: Lang, message: string, status: number): Response {
  const m = MESSAGES[lang];
  const home = lang === 'ms' ? '/ms' : '/';
  return new Response(
    `<!doctype html><html lang="${lang === 'ms' ? 'ms-MY' : 'en-MY'}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${m.failTitle} | OpsNest</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#FAFAF6;color:#17211D;font:16px/1.6 Arial,sans-serif}
main{max-width:34rem}h1{font-size:1.5rem;margin:0 0 .75rem}a{color:#174C3C;font-weight:600}</style></head>
<body><main><h1>${m.failTitle}</h1><p>${escapeHtml(message)}</p>
<p>${m.failEmail} <a href="mailto:${CONTACT.email}">${CONTACT.email}</a> ${m.failWhatsApp} <a href="${CONTACT.wa}">${CONTACT.phoneDisplay}</a>.</p>
<p><a href="${home}#contact">${m.back}</a></p></main></body></html>`,
    {
      status,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
    }
  );
}

function ok(request: Request, lang: Lang): Response {
  if (wantsJson(request)) return json({ ok: true });
  const path = lang === 'ms' ? '/ms/thank-you' : '/thank-you';
  return Response.redirect(new URL(path, request.url).toString(), 303);
}

function fail(request: Request, lang: Lang, key: string, status: number): Response {
  const message = MESSAGES[lang][key] ?? MESSAGES[lang].delivery;
  if (wantsJson(request)) return json({ ok: false, error: message, field: key }, status);
  return htmlError(lang, message, status);
}

async function readFields(request: Request): Promise<Fields> {
  const type = request.headers.get('Content-Type') || '';
  const fields: Fields = {};

  if (type.includes('application/json')) {
    const body = (await request.json()) as Record<string, unknown>;
    for (const [key, value] of Object.entries(body)) {
      fields[key] = typeof value === 'string' ? value : String(value ?? '');
    }
    return fields;
  }

  const form = await request.formData();
  for (const [key, value] of form.entries()) {
    fields[key] = typeof value === 'string' ? value : '';
  }
  return fields;
}

async function verifyTurnstile(secret: string, token: string, ip: string): Promise<boolean> {
  if (!token) return false;
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
  });
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

/** Best-effort throttle. Silently inactive unless a KV namespace is bound. */
async function isRateLimited(env: Env, ip: string): Promise<boolean> {
  if (!env.RATE_LIMIT || !ip) return false;
  const key = `lead:${ip}`;
  const current = Number((await env.RATE_LIMIT.get(key)) || 0);
  if (current >= RATE_LIMIT_MAX) return true;
  await env.RATE_LIMIT.put(key, String(current + 1), { expirationTtl: RATE_LIMIT_WINDOW_S });
  return false;
}

/** Normalises a Malaysian or international number to digits with a leading plus. */
export function normalisePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (raw.trim().startsWith('+')) return `+${digits}`;
  if (digits.startsWith('60')) return `+${digits}`;
  if (digits.startsWith('0')) return `+6${digits}`;
  return `+${digits}`;
}

/** Returns the key of the first problem, or null when the lead is valid. */
export function validate(value: (key: string) => string): string | null {
  const required: Array<keyof typeof LIMITS> = ['name', 'phone', 'business', 'trade', 'problem'];
  for (const field of required) {
    if (!value(field)) return field;
  }
  for (const field of Object.keys(LIMITS) as Array<keyof typeof LIMITS>) {
    if (value(field).length > LIMITS[field]) return 'tooLong';
  }
  const phone = value('phone');
  const digits = phone.replace(/\D/g, '').length;
  if (!PHONE_RE.test(phone) || digits < 8 || digits > 15) return 'phone';
  const email = value('email');
  if (email && !EMAIL_RE.test(email)) return 'email';
  return null;
}

async function handlePost(request: Request, env: Env): Promise<Response> {
  let fields: Fields;
  try {
    fields = await readFields(request);
  } catch {
    return fail(request, 'en', 'unreadable', 400);
  }

  const value = (key: string) => (fields[key] ?? '').trim();
  const lang: Lang = value('lang') === 'ms' ? 'ms' : 'en';
  const ip = request.headers.get('CF-Connecting-IP') || '';

  // 1. Honeypot. Answer as if it worked so the bot stops retrying.
  if (value('nickname')) return ok(request, lang);

  // 2. Time trap. Only applied when the browser reported a load time.
  const loadedAt = Number(value('loaded_at'));
  if (loadedAt > 0 && Date.now() - loadedAt < MIN_FILL_MS) return ok(request, lang);

  // 3. Optional Turnstile.
  if (env.TURNSTILE_SECRET_KEY) {
    const passed = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, value('cf-turnstile-response'), ip);
    if (!passed) return fail(request, lang, 'turnstile', 403);
  }

  // 4. Throttle.
  if (await isRateLimited(env, ip)) return fail(request, lang, 'rate', 429);

  // 5. Validate.
  const problem = validate(value);
  if (problem) return fail(request, lang, problem, 400);

  const lead: LeadPayload = {
    name: value('name'),
    phone: normalisePhone(value('phone')),
    email: value('email'),
    business: value('business'),
    trade: value('trade'),
    problem: value('problem'),
    lang,
    meta: {
      submittedAt: new Date().toISOString(),
      userAgent: (request.headers.get('User-Agent') || '').slice(0, 300),
      country: request.headers.get('CF-IPCountry') || 'unknown',
      referer: (request.headers.get('Referer') || '').slice(0, 300),
    },
  };

  try {
    await sendLead(env, lead);
  } catch (error) {
    console.error('Lead delivery failed:', error);
    return fail(request, lang, 'delivery', 502);
  }

  return ok(request, lang);
}

/** Single entry point: POST is the endpoint, everything else is refused. */
export async function handleLead(request: Request, env: Env): Promise<Response> {
  if (request.method === 'POST') return handlePost(request, env);
  return new Response('Method Not Allowed', {
    status: 405,
    headers: { Allow: 'POST', 'Cache-Control': 'no-store' },
  });
}
