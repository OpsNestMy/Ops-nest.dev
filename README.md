# OpsNest — ops-nest.dev

Marketing site and lead-generation funnel for OpsNest.

> Custom business systems built around the way your business actually works.
> **Built for you. Owned by you.**

Static Astro site, no UI framework, no client-side router. Deployed as a
**Cloudflare Worker with static assets**: the pages are served straight from the
edge, and a small Worker handles exactly one route — the inquiry form endpoint,
which emails submissions. Total shipped JavaScript is roughly **3 KB gzipped**.

---

## Quick reference

| | |
|---|---|
| **Local development** | `npm run dev` → http://localhost:4321 |
| **Production build** | `npm run build` |
| **Build output directory** | `dist` |
| **Preview the real thing** | `npm run build && npm run preview` → http://localhost:8787 |
| **Deploy from your machine** | `npm run deploy` |
| **Node version** | 20.3+ or 22+ |
| **Framework** | Astro 5, static output, on a Cloudflare Worker |

```bash
npm install
npm run dev
```

---

## Table of contents

1. [Architecture](#architecture)
2. [Design system](#design-system)
3. [The lead form](#the-lead-form)
4. [Environment variables](#environment-variables)
5. [Email setup](#email-setup)
6. [Spam prevention](#spam-prevention)
7. [Deploying to Cloudflare](#deploying-to-cloudflare)
8. [Custom domain](#custom-domain)
9. [Analytics](#analytics)
10. [Accessibility](#accessibility)
11. [Regenerating brand assets](#regenerating-brand-assets)
12. [What still needs your input](#what-still-needs-your-input)

---

## Architecture

```
.
├── wrangler.jsonc                # Worker config: entry point + ./dist assets
├── worker/                       # Server side — the only non-static code
│   ├── index.ts                  # Entry: /api/lead → handler, else ASSETS
│   ├── lead.ts                   # POST /api/lead
│   ├── email.ts                  # Provider adapter — swap providers here only
│   └── tsconfig.json
├── public/                       # Copied verbatim to dist/
│   ├── _headers                  # Security + caching headers
│   ├── favicon.svg / .ico
│   ├── apple-touch-icon.png
│   ├── icon-192.png / icon-512.png
│   ├── og-image.png              # 1200×630 social card
│   ├── robots.txt
│   └── site.webmanifest
├── scripts/
│   └── generate-assets.mjs       # Rasterizes the logo into icons + OG card
├── src/
│   ├── components/               # One component per funnel section
│   │   ├── Header.astro          # Sticky nav + accessible mobile menu
│   │   ├── Hero.astro            # §1  Headline + fragmented→organized diagram
│   │   ├── Problems.astro        # §2  "Does running your business feel…"
│   │   ├── CurrentSolutions.astro# §3  The three usual responses
│   │   ├── Gap.astro             # §4  The gap → OpsNest reveal
│   │   ├── WhatWeDo.astro        # §5  The missing system
│   │   ├── Capabilities.astro    # §6  Outcome cards + CTA
│   │   ├── Differentiators.astro # §7  Ownership, no lock-in, honest caveats
│   │   ├── BeforeAfter.astro     # §8  Manual chain vs automated chain
│   │   ├── Process.astro         # §9  Six-step timeline
│   │   ├── PricingPhilosophy.astro # §10
│   │   ├── FAQ.astro             # §11 Native <details> accordion
│   │   ├── LeadForm.astro        # §12 The conversion destination
│   │   ├── Footer.astro
│   │   ├── Icon.astro            # Shared line-icon set
│   │   └── Logo.astro            # Mark + wordmark
│   ├── data/faqs.ts              # Feeds both the accordion and FAQPage JSON-LD
│   ├── layouts/Layout.astro      # <head>, SEO, JSON-LD, script bootstrapping
│   ├── pages/
│   │   ├── index.astro           # The funnel
│   │   ├── privacy.astro
│   │   ├── terms.astro
│   │   ├── thank-you.astro       # No-JS success destination (noindex)
│   │   └── 404.astro
│   ├── scripts/
│   │   ├── analytics.ts          # Provider-agnostic event shim
│   │   └── reveal.ts             # IntersectionObserver scroll reveal
│   ├── styles/global.css         # Design tokens + primitives
│   ├── consts.ts                 # Brand strings, nav, event names
│   └── env.d.ts
├── astro.config.mjs
└── package.json
```

**Why no React.** Every interaction on the site is a toggle, a native
`<details>`, or a form submit. Three hand-written scripts totalling ~3 KB do
what a framework would need 40 KB+ to do. Nothing here benefits from a
component runtime.

**Why the page is one long argument.** The section order is the sales argument,
not a sitemap: problem → current workarounds → why those break → the missing
option → OpsNest → what can be built → why we're different → how it works →
objections → form. Reordering the components in `src/pages/index.astro` breaks
the argument, so treat that file as the funnel definition.

**Dependencies** (4 runtime, all build-time only in practice):

- `astro` — the framework
- `@astrojs/sitemap` — generates `sitemap-index.xml`
- `@fontsource-variable/manrope`, `@fontsource-variable/inter` — self-hosted
  variable fonts, so the site makes **zero third-party requests** on load

---

## Design system

All tokens live at the top of `src/styles/global.css`. Change them there and
the whole site follows.

| Token | Value | Role |
|---|---|---|
| `--c-green-900` | `#174C3C` | Primary Nest Green |
| `--c-green-700` | `#2F745F` | Secondary Growth Green |
| `--c-signal` | `#F4C542` | Signal Yellow |
| `--c-bg` | `#FAFAF6` | Warm White background |
| `--c-ink` | `#17211D` | Operations Charcoal |
| `--c-surface` | `#EFF4F0` | Soft Surface |

Colour is budgeted roughly **70% warm white / neutral, 20% green + charcoal,
10% yellow**. Yellow is deliberately restricted to four primary CTAs, small
indicators, and accent rules — never body text, never large fills, never yellow
text on white.

Type: **Manrope** for headings, **Inter** for body, both self-hosted variable
fonts. All sizes are fluid `clamp()` values, so there are no typography
breakpoints to maintain.

The diagrams are hand-authored SVG and CSS grid — no images and no charting
library. The hero rails use `preserveAspectRatio="none"` with
`vector-effect: non-scaling-stroke`, which lets the curves stretch to any column
width while the stroke stays exactly 1.4px. Below 980px the rails are replaced
by a vertical flow, not merely stacked.

Motion is limited to fades, a rising reveal, and one slow pulse along the hero
rails. `prefers-reduced-motion: reduce` disables all of it, including the
scroll-reveal transform.

---

## The lead form

The form is the point of the site, so it is built to survive things going wrong.

**With JavaScript** — submits via `fetch` to `/api/lead`, then swaps the form
for the success state: *"Your workflow has reached the Nest."*

**Without JavaScript** — the form is a plain `<form method="POST"
action="/api/lead">`. The function replies with a `303` redirect to
`/thank-you`, which carries the same message. Nothing is lost.

**If the endpoint fails** — an inline error appears with a `mailto:` fallback to
`opsnest.my@gmail.com`, so a lead is never silently dropped.

Fields — required: name, work email, business name, what the business does,
what's currently wasting their time (large textarea). Optional: website.

Validation is progressive: nothing is flagged until you attempt to submit or
leave a field you've already touched. Errors are announced through
`aria-invalid` and `aria-describedby`, and focus jumps to the first problem.

### Request flow

```
Browser ──POST /api/lead──▶ Worker (worker/lead.ts)
                             │  honeypot → time trap → Turnstile (optional)
                             │  → rate limit (optional) → validation
                             ▼
                           sendLead()  (worker/email.ts)
                             │
                             ├─ Resend API ──▶ opsnest.my@gmail.com
                             └─ or any webhook (Zapier / Make / n8n / custom)
```

The frontend knows only the URL `/api/lead`. **Changing email provider means
editing `worker/email.ts` and nothing else** — no component changes, no rebuild
of the form, no new field names.

---

## Environment variables

Set these in the Worker → **Settings → Variables and secrets**. Nothing
here is exposed to the browser except `PUBLIC_TURNSTILE_SITE_KEY`, which is
public by design.

| Variable | Where | Required | Purpose |
|---|---|---|---|
| `RESEND_API_KEY` | Secret | Yes* | Resend API key |
| `LEAD_TO_EMAIL` | Plaintext | No | Recipient. Defaults to `opsnest.my@gmail.com` |
| `LEAD_FROM_EMAIL` | Plaintext | No | Sender. Defaults to Resend's shared sender |
| `EMAIL_PROVIDER` | Plaintext | No | `resend` or `webhook`. Auto-detected otherwise |
| `LEAD_WEBHOOK_URL` | Secret | Yes* | Alternative to Resend |
| `LEAD_WEBHOOK_TOKEN` | Secret | No | Bearer token for the webhook |
|  `PUBLIC_TURNSTILE_SITE_KEY` | Plaintext, **build-time** | No | Enables the Turnstile widget |
| `TURNSTILE_SECRET_KEY` | Secret | No | Verifies Turnstile server-side |

\* You need **either** `RESEND_API_KEY` **or** `LEAD_WEBHOOK_URL`. With neither,
the endpoint returns a 502 and the form shows its `mailto:` fallback.

For local testing, copy `.dev.vars.example` to `.dev.vars` (git-ignored) and run
`npm run preview`.

>  `PUBLIC_TURNSTILE_SITE_KEY` is read at **build** time, so it must be set as a
> build environment variable and the site must be rebuilt for it to take effect.
> The other variables are read at request time and apply immediately.

---

## Email setup

**Recommended: Resend.** Free tier covers far more than this form will produce.

1. Create an account at [resend.com](https://resend.com).
2. **API Keys → Create API Key**, sending permission only. Copy it once.
3. In the Worker → Settings → Variables and secrets, add
   `RESEND_API_KEY` as an **encrypted** secret for Production (and Preview if
   you want the form live on preview branches).
4. Redeploy, or wait for the next deploy. Secrets apply at request time, so an
   existing deployment picks them up on the next request.

Out of the box, mail is sent from Resend's shared `onboarding@resend.dev`
sender and `Reply-To` is set to the person who filled the form — so replying
from Gmail reaches them directly. That works immediately with no DNS changes.

**To send from your own domain** (better deliverability, looks professional):

1. Resend → **Domains → Add Domain** → `ops-nest.dev`.
2. Add the DKIM/SPF records Resend gives you to Cloudflare DNS. Set those
   records to **DNS only** (grey cloud), not proxied.
3. Once verified, set `LEAD_FROM_EMAIL` to
   `OpsNest Website <website@ops-nest.dev>`.

**Alternative: any webhook.** Set `LEAD_WEBHOOK_URL` (and optionally
`LEAD_WEBHOOK_TOKEN`) instead of the Resend key. The function POSTs JSON
containing `subject`, `to`, `text` and the full structured `lead` object. Point
it at Zapier, Make, n8n, a Google Sheet appender, or a CRM — no code change.

---

## Spam prevention

Four layers, ordered cheapest-first, none of which inconvenience a real visitor:

1. **Honeypot** — a visually hidden `nickname` field. If it's filled, the
   function returns success without sending anything, so the bot stops retrying.
2. **Time trap** — submissions arriving under 2.5 seconds after page load are
   silently discarded. Skipped entirely when JavaScript is off, so no-JS
   visitors are never blocked.
3. **Turnstile** *(optional)* — set both Turnstile variables to enable. Without
   them, no third-party script loads at all.
4. **Rate limiting** *(optional)* — bind a KV namespace named `RATE_LIMIT` in
   the Worker → Settings → Bindings → KV namespace. Caps one IP at 5
   submissions per hour. Inactive and harmless if the binding is absent.

Server-side validation runs regardless: required fields, length caps, and email
format are re-checked on the server, never trusting the client.

---

## Deploying to Cloudflare

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "OpsNest website"
git branch -M main
git remote add origin git@github.com:YOUR-ACCOUNT/opsnest-website.git
git push -u origin main
```

### 2. Create the Worker

Cloudflare dashboard → **Workers & Pages → Create application → Import a
repository**, choose the repository, then set:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | *(leave blank)* |

`wrangler.jsonc` supplies everything else: the entry point (`worker/index.ts`),
the assets directory (`./dist`), and the `run_worker_first` rule that guarantees
`/api/lead` reaches the Worker rather than static-asset handling.

The Worker name in `wrangler.jsonc` (`ops-nest-dev`) must match the Cloudflare
project name, or the deploy creates a second Worker.

### 3. Add your secrets

Settings → **Variables and secrets** → add `RESEND_API_KEY` as a **Secret** (see
[Email setup](#email-setup)). Redeploy.

### 4. Confirm the endpoint is live

```bash
curl -i https://ops-nest.dev/api/lead        # expect 405 Method Not Allowed
```

A 404 there means the Worker isn't handling the route — check that
`wrangler.jsonc` was deployed and the deploy command ran. Then submit the real
form once and confirm the email arrives.

Every push to `main` redeploys.

**Deploying without Git**, if you ever need to: `npm run deploy`.

---

## Custom domain

Assumes `ops-nest.dev` is registered and its nameservers point at Cloudflare.

1. Worker → **Domains & Routes → Add → Custom domain** → `ops-nest.dev`.
2. Repeat for `www.ops-nest.dev` if you want it to resolve.
3. Cloudflare creates the DNS records and issues the certificate automatically
   (a few minutes).
4. **Redirect www to apex** so there is one canonical host: Rules → Redirect
   Rules → `www.ops-nest.dev/*` → `https://ops-nest.dev/$1`, 301. The site's
   canonical tags, sitemap and Open Graph URLs all use the apex domain.
5. SSL/TLS mode: **Full (strict)**.

`.dev` is on the HSTS preload list, so browsers refuse plain HTTP outright. If
the site looks broken in the first minutes after attaching the domain, the
certificate is still issuing — wait rather than reconfigure.

The `site` value in `astro.config.mjs` (`https://ops-nest.dev`) drives canonical
URLs, the sitemap and social metadata. If the domain ever changes, change it
there — and in `public/robots.txt`.

---

## Analytics

Nothing tracks visitors today: no cookies, no third-party scripts, no
fingerprinting. The plumbing is in place so that adding a lightweight,
privacy-respecting provider later requires no redesign.

`src/scripts/analytics.ts` exposes `track(event, props)` and buffers everything
on `window.opsnestEvents`. It forwards to `window.dataLayer` or
`window.plausible` if either exists — so wiring up a provider is one script tag
plus, at most, one line in that file.

Any element with `data-event="name"` is tracked on click; `data-event-*`
attributes become properties. Already instrumented:

| Event | Fires when |
|---|---|
| `hero_cta_clicked` | Either hero CTA (`data-event-location` distinguishes them) |
| `capabilities_cta_clicked` | "Tell Us About It" |
| `pricing_cta_clicked` | "Tell Us Your Problem" |
| `header_cta_clicked` | Header / mobile-menu CTA |
| `lead_form_started` | First keystroke in the form |
| `lead_form_submitted` | Successful submission |

**Suggested provider:** Cloudflare Web Analytics — free, cookieless, one script
tag, no consent banner required. Add it to `src/layouts/Layout.astro` and add
`https://static.cloudflareinsights.com` to the `script-src` list in
`public/_headers`.

---

## Accessibility

- Semantic landmarks, skip link, one `<h1>` per page, no heading level skips
- Visible 3px focus rings everywhere, recoloured to yellow on dark sections
- Mobile menu: `aria-expanded`, `aria-controls`, Escape to close, scroll lock,
  auto-close when crossing to the desktop layout
- FAQ uses native `<details>`/`<summary>` — keyboard and screen-reader support
  comes for free, and it still works with JavaScript disabled
- Form: real `<label>` elements, `aria-invalid`, `aria-describedby`, focus moves
  to the first error, success state announced and focused
- The hero diagram is `aria-hidden` with a text description for screen readers
- Body text meets WCAG AA against its background; yellow is never used as text
- `prefers-reduced-motion: reduce` disables every animation and transition

---

## Regenerating brand assets

`public/favicon.svg` is the source of truth for the mark. After editing it:

```bash
node scripts/generate-assets.mjs
```

This regenerates `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`,
`icon-512.png` and `og-image.png`. It is deliberately **not** part of
`npm run build` — the outputs are committed, so deploys stay fast and don't
depend on image tooling. It uses `sharp`, which arrives with Astro.

When the final logo is supplied, replace `public/favicon.svg` and the inline
paths in `src/components/Logo.astro`, then re-run the script.

---

## What still needs your input

1. **Resend API key** — the form cannot deliver mail until `RESEND_API_KEY` is
   set in Cloudflare. This is the only blocking item.
2. **Domain verification with Resend** — optional but recommended, so inquiries
   arrive from `@ops-nest.dev` rather than the shared sender.
3. **Legal review** — `/privacy` and `/terms` are written specifically for this
   site and are accurate about what it does, but they are not legal advice.
   Have them checked, and add your legal entity name if you later decide to
   display it.
4. **Final logo** — the current mark is the placeholder described in the brief:
   an "O" arch over two nested arcs. See
   [Regenerating brand assets](#regenerating-brand-assets).
5. **Turnstile** — only worth enabling if spam actually appears. The honeypot
   and time trap handle ordinary bots on their own.

### Suggested next improvements

- **Case studies.** The single biggest conversion gain available. One page per
  project — the workflow before, what was built, what changed — linked from
  §6 and §9. Nothing else on this page is doing the job that proof does.
- **A "what a first project looks like" page.** The most common unasked
  question after reading the pricing philosophy is "so what does this cost me,
  roughly?" A worked example with a real scope and range answers it without
  publishing fixed packages.
- **Per-industry landing pages** (`/for/salons`, `/for/contractors`) reusing the
  same components with industry-specific problem copy — the components are
  already parameterised enough to make this cheap.
- **Store leads in KV or D1** in addition to email, so nothing depends on one
  inbox.
