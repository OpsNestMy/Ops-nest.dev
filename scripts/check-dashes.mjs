/**
 * Fails the build if an em dash (or an en dash) appears anywhere a visitor
 * could see it: the built site in dist/, the copy in src/i18n/, the live
 * components and layout, and the worker's messages and emails.
 *
 * House rule: no em dashes on ops-nest.dev. Use a comma, a full stop, a colon
 * or "to" for ranges.
 *
 *   node scripts/check-dashes.mjs          scan everything
 *   node scripts/check-dashes.mjs --src    scan sources only (no build needed)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Literal characters and every HTML spelling of them. */
export const DASH_PATTERNS = [
  { name: 'em dash', re: /—|&mdash;|&#8212;|&#x2014;/gi },
  { name: 'en dash', re: /–|&ndash;|&#8211;|&#x2013;/gi },
];

const TEXT_EXT = new Set(['.html', '.js', '.css', '.xml', '.txt', '.webmanifest', '.json', '.ts', '.astro', '.mjs', '.svg']);

const SOURCES = [
  'src/i18n',
  'src/components/site',
  'src/layouts/Site.astro',
  'src/pages',
  'src/lib',
  'src/scripts/cursor.ts',
  'src/styles/site.css',
  'src/consts.ts',
  'worker',
  'public/_headers',
  'public/robots.txt',
  'public/site.webmanifest',
];

function walk(target, out = []) {
  if (!fs.existsSync(target)) return out;
  const stat = fs.statSync(target);
  if (stat.isFile()) {
    if (TEXT_EXT.has(path.extname(target)) || path.basename(target).startsWith('_')) out.push(target);
    return out;
  }
  for (const entry of fs.readdirSync(target)) walk(path.join(target, entry), out);
  return out;
}

export function findDashes(text) {
  const hits = [];
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    for (const { name, re } of DASH_PATTERNS) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(line))) {
        hits.push({ line: i + 1, column: m.index + 1, name, excerpt: line.slice(Math.max(0, m.index - 30), m.index + 30).trim() });
      }
    }
  });
  return hits;
}

function main() {
  const srcOnly = process.argv.includes('--src');
  const targets = SOURCES.map((p) => path.join(root, p));
  if (!srcOnly) {
    const dist = path.join(root, 'dist');
    if (!fs.existsSync(dist)) {
      console.error('check-dashes: dist/ not found. Run the build first, or pass --src.');
      process.exit(1);
    }
    targets.push(dist);
  }

  const files = targets.flatMap((t) => walk(t));
  let count = 0;
  for (const file of files) {
    const hits = findDashes(fs.readFileSync(file, 'utf8'));
    for (const h of hits) {
      count++;
      console.error(`${path.relative(root, file)}:${h.line}:${h.column}  ${h.name}  ...${h.excerpt}...`);
    }
  }

  if (count) {
    console.error(`\ncheck-dashes: found ${count} dash(es) in ${files.length} files. Replace them before deploying.`);
    process.exit(1);
  }
  console.log(`check-dashes: no em or en dashes in ${files.length} files.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
