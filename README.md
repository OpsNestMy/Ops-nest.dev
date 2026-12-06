# OpsNest, ops-nest.dev

Marketing site and lead funnel for OpsNest: booking, quotation and invoice
systems for Malaysian service businesses, built inside the client's own Google
account. From RM 499, paid once.

Static Astro site in English and Bahasa Malaysia, deployed as a **Cloudflare
Worker with static assets**. The Worker handles one route, the enquiry form
(`/api/lead`); everything else is served straight from the edge.

> To publish this site, read **[PUBLISHING.md](PUBLISHING.md)**. It is written
> step by step.

---

## Quick reference

| | |
|---|---|
| Local development | `npm run dev`, then open http://localhost:4321 (Malay at `/ms`) |
| Production build | `npm run build` (builds, then fails if any em dash slipped in) |
| Tests | `npm test` |
| Preview the real Worker | `npm run build && npm run preview`, then http://localhost:8787 |
| Deploy from your machine | `npm run deploy` |
| Node version | 20.3+ or 22+ |

```bash
npm install
npm run dev
```

---

## What is on the page, and why in this order

The home page is a funnel. `src/components/site/Home.astro` defines the order:

| # | Section | Job in the funnel |
|---|---|---|
| 1 | `Hero` | Hook. Names the pain ("running your business from chat history"), states the offer and price, first WhatsApp button. Beside it, the pieces of a service business (booking, reminder, quotation, invoice, payment) float around the brand mark and fly into it as you scroll. |
| 2 | `Pain` | Recognition. Five everyday leaks, each crossed out as you scroll, ending on "One system catches all of it." |
| 2b | `Story` | The solution playing out. A pinned, scroll-driven sequence: one aircon booking goes from WhatsApp message to job board, reminder, quotation to invoice, and payment, in step with the scroll. |
| 3 | `Systems` | Proof. Three sample systems (bookings, quotation to invoice, owner dashboard) with sample data and redacted customer details. The quotation really converts to an invoice when clicked. |
| 4 | `Plan` | Micro-commitment. Visitors tick what they need; the answers become a pre-filled WhatsApp message. |
| 5 | `Process` | Removes fear of the unknown: five steps, price known before work starts. |
| 6 | `Pricing` | The offer: from RM 499, paid once, what is included, what changes the price, the honest note about Google costs. |
| 7 | `About` | Why the business exists: the vision (filled in word by word as you scroll), the mission, the origin story, principles and the SSM registration card. No founder photo or name. |
| 8 | `FAQ` | Objections. |
| 9 | `Contact` | The ask: WhatsApp first, a form as the fallback. |

A floating WhatsApp bar (`StickyBar`) appears on phones once the hero button
has scrolled away, and steps aside at the contact section.

Reordering the sections changes the argument, so treat `Home.astro` as the
funnel definition.

---

## Editing the words

All visible copy lives in two files with identical shapes:

- `src/i18n/en.ts`: English
- `src/i18n/ms.ts`: Bahasa Malaysia
- `src/i18n/legal.ts`: privacy notice and terms, both languages

Business facts (legal name, SSM numbers, phone, email, starting price) live
once in `src/consts.ts`. Change the phone number there and every WhatsApp link,
the footer, the registration card and the structured data follow.

Rules the tests enforce (`tests/i18n.test.ts`):

- English and Malay must have the same keys and the same list lengths.
- No empty strings, no exclamation marks.
- **No em dashes and no en dashes**, anywhere. Use a comma, a full stop, a
  colon, or "to" for ranges. `npm run build` also scans the built site and
  fails if one appears (`scripts/check-dashes.mjs`).

Brand voice (from Brand Guide v1.0): plain, specific, sentence case, no emoji,
English and Malay never mixed in one paragraph.

---

## Design system

Tokens are at the top of `src/styles/site.css`, taken from Brand Guide v1.0.

| Token | Hex | Role |
|---|---|---|
| `--ink` | `#17211D` | Text, "Ops" in the wordmark |
| `--forest` | `#174C3C` | Primary: buttons, "Nest", the dome |
| `--deep` | `#1D362E` | Dark sections |
| `--sage` | `#2F745F` | Cradle, links, secondary text (14px and up) |
| `--mint` | `#6FAE95` | Sage's stand-in on dark only |
| `--amber` | `#F4C542` | The lift. One highlight per view, never text on light |
| `--canvas` | `#FAFAF6` | Every light background |
| `--stone` | `#E4E2D9` | Rules and borders only |

Type: **Manrope** (display), **IBM Plex Sans** (body), **IBM Plex Mono**
(prices, numbers, phone, SSM, quotation numbers). All self-hosted, so the site
makes no font requests to Google.

The logo is the outlined brand file `public/brand/opsnest-horizontal-color.svg`,
inlined by `Logo.astro` so it can switch colours on dark backgrounds. It is
never re-typed in a font.

### Motion

Libraries: **GSAP** (with ScrollTrigger and SplitText) and **Lenis**. GSAP,
including all its plugins, has been free for commercial use since April 2025.
Both are bundled with the site, so there are no outside script requests.

- **Page curtain** (`Curtain.astro`, `src/scripts/curtain.ts`): on the first
  visit the brand mark draws on deep green and the curtain lifts; later pages
  lift quickly. Following a link to another page (including the language
  switch) drops the curtain first, so pages never cut.
- **Smooth scrolling** (Lenis) with in-page links that glide.
- **Hero**: headline rises line by line, the nest draws, chips pop in and
  float; on scroll they fly into the centre card; with a mouse they drift by
  depth.
- **Story**: scroll-scrubbed GSAP timeline (`Story.astro`).
- **Section headlines** rise word by word out of a mask (`data-split`).
- **Blocks** fade up as they arrive (`data-rise`).
- **Dark sections** arrive as an inset card that widens to full width
  (`data-expand`).
- **Vision** fills in word by word as you scroll through it (`data-fill`).
- **Trades marquee** leans with scroll speed; the **footer** rises out from
  under the page.
- **Buttons**: the amber "lift" arc draws on hover; main buttons lean toward
  the pointer.

All attribute-driven motion lives in `src/scripts/motion.ts`.

**Custom cursor** (`src/scripts/cursor.ts`): an amber dot (the lift) with a
forest dome that follows. It widens over anything clickable, turns into a
"Sample data" label over the sample screens, turns white on dark sections, and
gets out of the way over form fields. It only runs on a mouse or trackpad;
touch screens keep their normal behaviour.

**Reduced motion** (the "Animation effects" switch on Windows, "Reduce
motion" on Mac and phones): the site stays alive but calm. Entrances, the
curtain, the scroll story and state changes stay. Smooth-scroll inertia,
parallax, leaning, floating and endless loops go, and reveals travel a shorter
distance. The custom cursor stays but sits exactly on the pointer.

---

## The enquiry form

Fields: name, WhatsApp number, email (optional), business name, type of
business, and what they want to stop doing by hand. Language is sent along, so
errors and the thank-you page come back in the visitor's language.

- **With JavaScript:** submits with `fetch`, shows the success state in place.
- **Without JavaScript:** a normal form post; the Worker redirects to
  `/thank-you` or `/ms/thank-you`.
- **On failure:** a localised message, with WhatsApp and email as fallbacks.

The notification email includes a **Reply on WhatsApp** link for the lead.

### Environment variables (Cloudflare, Worker settings)

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` (secret) | One of these two | Resend API key |
| `LEAD_WEBHOOK_URL` (secret) | One of these two | Any webhook instead of Resend |
| `LEAD_WEBHOOK_TOKEN` (secret) | No | Bearer token for the webhook |
| `LEAD_TO_EMAIL` | No | Recipient. Defaults to `opsnest.my@gmail.com`, the same as the previous site |
| `LEAD_FROM_EMAIL` | No | Sender, once the domain is verified with Resend |
| `EMAIL_PROVIDER` | No | `resend` or `webhook`, if both are set |
| `PUBLIC_TURNSTILE_SITE_KEY` | No | Build time. Enables Turnstile |
| `TURNSTILE_SECRET_KEY` (secret) | No | Verifies Turnstile |

> `wrangler.jsonc` sets `keep_vars: true`, so deploying never removes the
> variables you set in the Cloudflare dashboard. Secrets (`RESEND_API_KEY`)
> are always kept. The email setup on the live site carries over untouched.

Spam protection: honeypot field, a 2.5 second time trap, optional Turnstile,
optional per-IP limit (bind a KV namespace called `RATE_LIMIT`).

---

## Analytics

Cloudflare Web Analytics (cookieless) is enabled on the zone. The previous
Content-Security-Policy blocked its script; `public/_headers` now allows
`static.cloudflareinsights.com` and `cloudflareinsights.com`, so visits
should start being counted after this deploy.

Clicks on anything with `data-event` are also pushed to
`window.opsnestEvents` (see `src/scripts/analytics.ts`). Tracked:
`whatsapp_clicked` (with location: header, hero, pricing, faq, contact,
sticky, menu), `plan_whatsapp_clicked`, `system_tab_viewed`,
`language_switched`, `lead_form_started`, `lead_form_submitted`.

---

## Files

```
src/
  consts.ts                 Business facts: name, SSM, phone, email, price
  i18n/en.ts, ms.ts         All copy, one file per language
  i18n/legal.ts             Privacy and terms, both languages
  lib/whatsapp.ts           wa.me links and the plan-builder message
  layouts/Site.astro        <head>, SEO, hreflang, structured data
  components/site/          Every live component (see the funnel table)
  pages/                    index, privacy, terms, thank-you, 404
  pages/ms/                 The same pages in Malay
  scripts/cursor.ts         Custom cursor and magnetic buttons
  scripts/motion.ts         Smooth scroll, reveals, parallax, section transitions
  scripts/curtain.ts        Page curtain between pages
  scripts/reveal.ts         Scroll reveal for large blocks
  scripts/analytics.ts      Event shim
  styles/site.css           Tokens and shared primitives
worker/                     /api/lead and the email adapter
tests/                      Vitest: copy parity, dash guard, form endpoint
scripts/check-dashes.mjs    Fails the build on any em or en dash
scripts/og-card.html        Social card template (og-image.png, og-image-ms.png)
scripts/generate-og.mjs     Renders the social cards (needs Playwright)
public/brand/               Favicon and logo files from Brand Guide v1.0
```

### Legacy files, no longer used

These belong to the August 2026 site. Nothing imports them and they are not
built. They were left in place rather than deleted; remove them whenever you
like:

`src/components/*.astro` (the top-level ones, not `site/`),
`src/layouts/Layout.astro`, `src/styles/global.css`, `src/data/faqs.ts`,
`scripts/generate-assets.mjs` (do not run it: it would overwrite the brand
favicons and social card with the old placeholder mark).

---

## After the first deploy

1. Submit the form once on the live site and confirm the email arrives at
   `hello@ops-nest.dev`.
2. In Google Search Console, request indexing of `https://ops-nest.dev/` and
   `https://ops-nest.dev/ms` so Google picks up the new favicon and the Malay
   page.
3. Share the link in WhatsApp once to check the preview card.
