/**
 * Single source of truth for site-wide constants.
 * Keep brand strings here so copy never drifts between components.
 */

export const SITE = {
  name: 'OpsNest',
  domain: 'ops-nest.dev',
  url: 'https://ops-nest.dev',
  tagline: 'Your business operations finally have a nest.',
  proposition: 'Built for you. Owned by you.',
  description:
    'OpsNest builds simple custom business systems around the way your company already works — without another expensive monthly software subscription.',
  email: 'opsnest.my@gmail.com',
} as const;

export const NAV_LINKS = [
  { label: 'What We Fix', href: '/#what-we-fix' },
  { label: 'What We Build', href: '/#what-we-build' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'FAQ', href: '/#faq' },
] as const;

/** Anchor for the lead form — referenced by every conversion CTA. */
export const FORM_ANCHOR = '/#tell-us';

/** Analytics event names. See src/scripts/analytics.ts. */
export const EVENTS = {
  heroCta: 'hero_cta_clicked',
  capabilitiesCta: 'capabilities_cta_clicked',
  formStarted: 'lead_form_started',
  formSubmitted: 'lead_form_submitted',
} as const;
