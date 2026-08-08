/**
 * POST /api/lead — the only server-side surface on the site.
 *
 * API keys stay in the Cloudflare environment and never appear in the client
 * bundle. The static site is unchanged by which provider actually delivers the
 * mail (see email.ts).
 *
 * Works with and without JavaScript: a fetch request gets JSON back, a plain
 * form post gets a redirect to /thank-you.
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

const LIMITS = {
  name: 120,
  email: 200,
  business: 160,
  website: 200,
  does: 300,
  problem: 4000,
} as const;

/** Bots that fill the whole form still trip one of these. */
const MIN_FILL_MS = 2500;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_S = 3600;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

type Fields = Record<string, string>;

function wantsJson(request: Request): boolean {
  const accept = request.headers.get('Accept') || '';
  return accept.includes('application/json');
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

/** No-JS responses: a redirect on success, a small readable page on failure. */
function htmlError(message: string, status: number): Response {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>We couldn't send that — OpsNest</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#FAFAF6;color:#2C3833;font:16px/1.6 system-ui,Segoe UI,Roboto,sans-serif}
main{max-width:34rem;text-align:center}h1{color:#17211D;font-size:1.5rem;margin:0 0 .75rem}
a{color:#174C3C;font-weight:600}</style></head>
<body><main><h1>We couldn&rsquo;t send that</h1><p>${message}</p>
<p>You can also email us directly at <a href="mailto:opsnest.my@gmail.com">opsnest.my@gmail.com</a>.</p>
<p><a href="/#tell-us">Back to the form</a></p></main></body></html>`,
    {
      status,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    }
  );
}

function ok(request: Request): Response {
  if (wantsJson(request)) return json({ ok: true });
  return Response.redirect(new URL('/thank-you', request.url).toString(), 303);
}

function fail(request: Request, message: string, status: number): Response {
  if (wantsJson(request)) return json({ ok: false, error: message }, status);
  return htmlError(message, status);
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

async function verifyTurnstile(
  secret: string,
  token: string,
  ip: string
): Promise<boolean> {
  if (!token) return false;

  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);

  const response = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    { method: 'POST', body }
  );

  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

/** Best-effort throttle. Silently inactive unless a KV namespace is bound. */
async function isRateLimited(env: Env, ip: string): Promise<boolean> {
  if (!env.RATE_LIMIT || !ip) return false;

  const key = `lead:${ip}`;
  const current = Number((await env.RATE_LIMIT.get(key)) || 0);
  if (current >= RATE_LIMIT_MAX) return true;

  await env.RATE_LIMIT.put(key, String(current + 1), {
    expirationTtl: RATE_LIMIT_WINDOW_S,
  });
  return false;
}

async function handlePost(request: Request, env: Env): Promise<Response> {
  let fields: Fields;
  try {
    fields = await readFields(request);
  } catch {
    return fail(request, 'That submission could not be read.', 400);
  }

  const value = (key: string) => (fields[key] ?? '').trim();
  const ip = request.headers.get('CF-Connecting-IP') || '';

  // 1. Honeypot. Answer as if it worked so the bot stops retrying.
  if (value('nickname')) return ok(request);

  // 2. Time trap. Only applied when the browser reported a load time.
  const loadedAt = Number(value('loaded_at'));
  if (loadedAt > 0 && Date.now() - loadedAt < MIN_FILL_MS) {
    return ok(request);
  }

  // 3. Optional Turnstile.
  if (env.TURNSTILE_SECRET_KEY) {
    const passed = await verifyTurnstile(
      env.TURNSTILE_SECRET_KEY,
      value('cf-turnstile-response'),
      ip
    );
    if (!passed) {
      return fail(request, 'The anti-spam check did not pass. Please try again.', 403);
    }
  }

  // 4. Throttle.
  if (await isRateLimited(env, ip)) {
    return fail(
      request,
      'That is a lot of inquiries from one place. Please try again later.',
      429
    );
  }

  // 5. Validate.
  const required: Array<[keyof typeof LIMITS, string]> = [
    ['name', 'your name'],
    ['email', 'your work email'],
    ['business', 'your business name'],
    ['does', 'what your business does'],
    ['problem', "what's wasting your time"],
  ];

  for (const [field, label] of required) {
    if (!value(field)) return fail(request, `Please include ${label}.`, 400);
    if (value(field).length > LIMITS[field]) {
      return fail(request, `The ${field} field is too long.`, 400);
    }
  }

  if (!EMAIL_RE.test(value('email'))) {
    return fail(request, 'Please check the email address.', 400);
  }

  if (value('website').length > LIMITS.website) {
    return fail(request, 'The website field is too long.', 400);
  }

  const lead: LeadPayload = {
    name: value('name'),
    email: value('email'),
    business: value('business'),
    website: value('website'),
    does: value('does'),
    problem: value('problem'),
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
    return fail(
      request,
      'We could not deliver that message right now. Please try again shortly.',
      502
    );
  }

  return ok(request);
}

/** Single entry point: POST is the endpoint, everything else is refused. */
export async function handleLead(request: Request, env: Env): Promise<Response> {
  if (request.method === 'POST') return handlePost(request, env);

  return new Response('Method Not Allowed', {
    status: 405,
    headers: { Allow: 'POST', 'Cache-Control': 'no-store' },
  });
}
