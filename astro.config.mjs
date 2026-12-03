// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://ops-nest.dev',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you'),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-MY', ms: 'ms-MY' },
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
    // Emit /privacy.html rather than /privacy/index.html so Cloudflare Pages
    // serves /privacy with a 200 instead of a 308 to /privacy/.
    format: 'file',
  },
  compressHTML: true,
});
