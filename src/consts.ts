/**
 * Single source of truth for site-wide constants.
 *
 * Anything that is a fact about the business (registration, phone, email)
 * lives here once. Copy that changes with language lives in src/i18n/.
 */

export const SITE = {
  name: 'OpsNest',
  legalName: 'OPSNEST ENTERPRISE',
  domain: 'ops-nest.dev',
  url: 'https://ops-nest.dev',
  email: 'hello@ops-nest.dev',
  /** SSM registration: new-format number, then the old-format number. */
  ssm: {
    number: '202603206713',
    legacy: 'IP0630235-V',
  },
  phone: {
    /** As printed on the page. */
    display: '+60 17-545 2345',
    /** E.164 without the plus, as wa.me and tel: expect. */
    e164: '60175452345',
  },
  /** Lowest published starting price, in ringgit. */
  priceFrom: 499,
} as const;

export const LANGS = ['en', 'ms'] as const;
export type Lang = (typeof LANGS)[number];

/** Home path for each language. */
export const HOME: Record<Lang, string> = { en: '/', ms: '/ms' };

/** Section anchors, shared by both languages so the switcher can keep them. */
export const ANCHORS = {
  systems: 'systems',
  builder: 'plan',
  process: 'how-it-works',
  pricing: 'pricing',
  about: 'about',
  faq: 'faq',
  contact: 'contact',
} as const;

/** Analytics event names. See src/scripts/analytics.ts. */
export const EVENTS = {
  whatsapp: 'whatsapp_clicked',
  heroCta: 'hero_cta_clicked',
  systemTab: 'system_tab_viewed',
  planSent: 'plan_whatsapp_clicked',
  langSwitch: 'language_switched',
  formStarted: 'lead_form_started',
  formSubmitted: 'lead_form_submitted',
} as const;
