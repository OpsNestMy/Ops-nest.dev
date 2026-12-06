/**
 * Renders public/og-image.png (English) and public/og-image-ms.png (Malay)
 * from scripts/og-card.html.
 *
 * Needs Playwright, which is deliberately not a project dependency. To
 * regenerate after changing the headline or price:
 *   npm install --no-save playwright
 *   npx playwright install chromium
 *   node scripts/generate-og.mjs
 */
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const card = pathToFileURL(path.join(here, 'og-card.html')).href;
const out = (name) => path.join(here, '..', 'public', name);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, file] of [
  ['en', 'og-image.png'],
  ['ms', 'og-image-ms.png'],
]) {
  await page.goto(`${card}?lang=${lang}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out(file) });
  console.log('wrote', file);
}
await browser.close();
