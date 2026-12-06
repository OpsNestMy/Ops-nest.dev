import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { handleLead, normalisePhone, validate, type Env } from '../worker/lead';
import { buildSubject, buildText, buildHtml } from '../worker/email';
import { findDashes } from '../scripts/check-dashes.mjs';

const WEBHOOK = 'https://hooks.example.test/lead';

function env(extra: Partial<Env> = {}): Env {
  return {
    ASSETS: { fetch: async () => new Response('asset') } as unknown as Fetcher,
    LEAD_WEBHOOK_URL: WEBHOOK,
    ...extra,
  } as Env;
}

const valid = {
  name: 'Aisyah',
  phone: '012-345 6789',
  email: '',
  business: 'Sejuk Jaya Aircon',
  trade: 'Aircon servicing',
  problem: 'Bookings come in on WhatsApp and we lose track.',
  lang: 'en',
};

function post(fields: Record<string, string>, json = true, extraHeaders: Record<string, string> = {}): Request {
  const body = new FormData();
  for (const [k, v] of Object.entries(fields)) body.append(k, v);
  return new Request('https://ops-nest.dev/api/lead', {
    method: 'POST',
    headers: { ...(json ? { Accept: 'application/json' } : {}), ...extraHeaders },
    body,
  });
}

let sent: Array<{ url: string; body: any }> = [];

beforeEach(() => {
  sent = [];
  vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
    sent.push({ url, body: JSON.parse(String(init.body)) });
    return new Response('ok', { status: 200 });
  });
});

afterEach(() => vi.unstubAllGlobals());

describe('normalisePhone', () => {
  it.each([
    ['012-345 6789', '+60123456789'],
    ['0175452345', '+60175452345'],
    ['+60 17-545 2345', '+60175452345'],
    ['60175452345', '+60175452345'],
    ['+65 9123 4567', '+6591234567'],
  ])('%s becomes %s', (input, output) => {
    expect(normalisePhone(input)).toBe(output);
  });
});

describe('validate', () => {
  const v = (fields: Record<string, string>) => validate((k) => (fields[k] ?? '').trim());

  it('accepts a complete lead without email', () => {
    expect(v(valid)).toBeNull();
  });

  it.each(['name', 'phone', 'business', 'trade', 'problem'])('requires %s', (field) => {
    expect(v({ ...valid, [field]: '' })).toBe(field);
  });

  it('rejects short or lettered phone numbers', () => {
    expect(v({ ...valid, phone: '1234' })).toBe('phone');
    expect(v({ ...valid, phone: 'call me maybe' })).toBe('phone');
  });

  it('checks email only when given', () => {
    expect(v({ ...valid, email: 'not-an-email' })).toBe('email');
    expect(v({ ...valid, email: 'owner@example.com' })).toBeNull();
  });

  it('caps field lengths', () => {
    expect(v({ ...valid, problem: 'x'.repeat(4001) })).toBe('tooLong');
  });
});

describe('POST /api/lead', () => {
  it('refuses anything but POST', async () => {
    const res = await handleLead(new Request('https://ops-nest.dev/api/lead'), env());
    expect(res.status).toBe(405);
    expect(res.headers.get('Allow')).toBe('POST');
  });

  it('delivers a valid lead and answers JSON', async () => {
    const res = await handleLead(post(valid), env());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(sent).toHaveLength(1);
    expect(sent[0].url).toBe(WEBHOOK);
    expect(sent[0].body.lead).toMatchObject({ name: 'Aisyah', phone: '+60123456789', trade: 'Aircon servicing', lang: 'en' });
    // Recipient must stay where the live site already sends leads.
    expect(sent[0].body.to).toBe('opsnest.my@gmail.com');
  });

  it('redirects a no-JS English post to /thank-you', async () => {
    const res = await handleLead(post(valid, false), env());
    expect(res.status).toBe(303);
    expect(res.headers.get('Location')).toBe('https://ops-nest.dev/thank-you');
  });

  it('redirects a no-JS Malay post to /ms/thank-you', async () => {
    const res = await handleLead(post({ ...valid, lang: 'ms' }, false), env());
    expect(res.headers.get('Location')).toBe('https://ops-nest.dev/ms/thank-you');
  });

  it('answers validation errors in the visitor language', async () => {
    const en = await handleLead(post({ ...valid, name: '' }), env());
    expect(en.status).toBe(400);
    expect(await en.json()).toMatchObject({ ok: false, field: 'name', error: 'Please tell us your name.' });

    const ms = await handleLead(post({ ...valid, lang: 'ms', phone: '12' }), env());
    expect(await ms.json()).toMatchObject({ ok: false, field: 'phone', error: 'Sila masukkan nombor telefon yang boleh kami WhatsApp.' });
    expect(sent).toHaveLength(0);
  });

  it('shows a readable Malay page when a no-JS post fails', async () => {
    const res = await handleLead(post({ ...valid, lang: 'ms', business: '' }, false), env());
    expect(res.status).toBe(400);
    const html = await res.text();
    expect(html).toContain('lang="ms-MY"');
    expect(html).toContain('Sila beritahu nama perniagaan anda.');
    expect(html).toContain('hello@ops-nest.dev');
    expect(findDashes(html)).toEqual([]);
  });

  it('silently swallows honeypot submissions', async () => {
    const res = await handleLead(post({ ...valid, nickname: 'bot' }), env());
    expect(await res.json()).toEqual({ ok: true });
    expect(sent).toHaveLength(0);
  });

  it('silently swallows submissions faster than a human', async () => {
    const res = await handleLead(post({ ...valid, loaded_at: String(Date.now()) }), env());
    expect(await res.json()).toEqual({ ok: true });
    expect(sent).toHaveLength(0);
  });

  it('reports a 502 when no provider is configured', async () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    const res = await handleLead(post(valid), env({ LEAD_WEBHOOK_URL: undefined }));
    expect(res.status).toBe(502);
    quiet.mockRestore();
  });

  it('throttles after five submissions when a KV namespace is bound', async () => {
    const store = new Map<string, string>();
    const kv = {
      get: async (k: string) => store.get(k) ?? null,
      put: async (k: string, v: string) => void store.set(k, v),
    } as unknown as KVNamespace;
    const withIp = (fields: Record<string, string>) => post(fields, true, { 'CF-Connecting-IP': '203.0.113.9' });
    for (let i = 0; i < 5; i++) expect((await handleLead(withIp(valid), env({ RATE_LIMIT: kv }))).status).toBe(200);
    expect((await handleLead(withIp(valid), env({ RATE_LIMIT: kv }))).status).toBe(429);
  });
});

describe('notification email', () => {
  const lead = {
    ...valid,
    phone: '+60123456789',
    lang: 'ms' as const,
    meta: { submittedAt: '2026-12-04T00:00:00Z', userAgent: 'test', country: 'MY', referer: '' },
  };

  it('has a subject naming the business and trade', () => {
    expect(buildSubject(lead)).toBe('New OpsNest enquiry: Sejuk Jaya Aircon (Aircon servicing)');
  });

  it('includes a WhatsApp reply link and notes the missing email', () => {
    expect(buildText(lead)).toContain('https://wa.me/60123456789');
    expect(buildText(lead)).toContain('Email:         not given');
    expect(buildHtml(lead)).toContain('Reply on WhatsApp');
  });

  it('escapes HTML from the visitor', () => {
    const html = buildHtml({ ...lead, name: '<script>x</script>' });
    expect(html).not.toContain('<script>x');
    expect(html).toContain('&lt;script&gt;');
  });

  it('contains no dashes', () => {
    expect(findDashes(buildText(lead) + buildHtml(lead) + buildSubject(lead))).toEqual([]);
  });
});
