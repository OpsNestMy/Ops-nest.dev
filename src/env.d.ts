/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Optional Cloudflare Turnstile site key. Public by design. */
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
