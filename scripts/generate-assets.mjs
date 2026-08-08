/**
 * Rasterizes the brand mark into the binary assets browsers still insist on.
 *
 *   node scripts/generate-assets.mjs
 *
 * Run this only when the logo changes. The generated files are committed, so
 * `npm run build` stays free of image processing. `sharp` arrives with Astro.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const publicDir = path.join(root, 'public');

const ICON_SVG = await readFile(path.join(publicDir, 'favicon.svg'));

/** OpenGraph card: 1200x630, drawn as vectors so it stays crisp. */
const OG_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FAFAF6"/>
  <g stroke="#174C3C" stroke-opacity="0.06" stroke-width="1">
    ${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 75} 0V630"/>`).join('')}
    ${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${i * 75}H1200"/>`).join('')}
  </g>
  <rect x="0" y="0" width="1200" height="8" fill="#F4C542"/>

  <g transform="translate(84 92)">
    <g fill="none" stroke-width="4.6" stroke-linecap="round" transform="scale(1.75)">
      <path d="M6 18a10 10 0 0 1 20 0" stroke="#174C3C"/>
      <path d="M7 19.5Q16 26.5 25 19.5" stroke="#2F745F"/>
      <path d="M10.5 23Q16 27.5 21.5 23" stroke="#F4C542"/>
    </g>
    <text x="72" y="42" font-family="Manrope, Inter, Segoe UI, sans-serif" font-size="40" font-weight="800" letter-spacing="-1.4">
      <tspan fill="#17211D">Ops</tspan><tspan fill="#174C3C">Nest</tspan>
    </text>
  </g>

  <text font-family="Manrope, Inter, Segoe UI, sans-serif" font-size="55" font-weight="700" letter-spacing="-1.9" fill="#17211D">
    <tspan x="84" y="288">Your business shouldn&#8217;t need five apps</tspan>
    <tspan x="84" y="356">and three spreadsheets to stay organized.</tspan>
  </text>

  <text font-family="Inter, Segoe UI, sans-serif" font-size="29" fill="#54625A">
    <tspan x="84" y="436">Custom business systems built around the way your business actually works.</tspan>
  </text>

  <g transform="translate(84 508)">
    <rect x="0" y="0" width="1032" height="1" fill="#DDE5DF"/>
    <text font-family="Manrope, Inter, Segoe UI, sans-serif" font-size="26" font-weight="700" fill="#174C3C">
      <tspan x="0" y="56">Built for you. Owned by you.</tspan>
    </text>
    <text font-family="Inter, Segoe UI, sans-serif" font-size="24" fill="#54625A" text-anchor="end">
      <tspan x="1032" y="56">ops-nest.dev</tspan>
    </text>
  </g>
</svg>`;

/** Minimal ICO container wrapping a single PNG frame (supported since Vista). */
function pngToIco(png, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count

  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
  entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
  entry.writeUInt8(0, 2); // palette
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(header.length + entry.length, 12);

  return Buffer.concat([header, entry, png]);
}

async function main() {
  await mkdir(publicDir, { recursive: true });

  const targets = [
    ['apple-touch-icon.png', 180],
    ['icon-192.png', 192],
    ['icon-512.png', 512],
  ];

  for (const [file, size] of targets) {
    await sharp(ICON_SVG, { density: 384 })
      .resize(size, size)
      .png({ compressionLevel: 9 })
      .toFile(path.join(publicDir, file));
    console.log(`✓ ${file} (${size}px)`);
  }

  const ico32 = await sharp(ICON_SVG, { density: 384 })
    .resize(32, 32)
    .png({ compressionLevel: 9 })
    .toBuffer();
  await writeFile(path.join(publicDir, 'favicon.ico'), pngToIco(ico32, 32));
  console.log('✓ favicon.ico (32px)');

  await sharp(Buffer.from(OG_SVG))
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, 'og-image.png'));
  console.log('✓ og-image.png (1200x630)');
}

await main();
