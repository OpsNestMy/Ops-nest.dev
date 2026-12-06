import { describe, expect, it } from 'vitest';
import en from '../src/i18n/en';
import ms from '../src/i18n/ms';
import { LEGAL } from '../src/i18n/legal';
import { findDashes } from '../scripts/check-dashes.mjs';

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

/** Every leaf path with its value, arrays included by index. */
function leaves(value: Json, prefix = ''): Array<[string, Json]> {
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${prefix}[${i}]`));
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => leaves(v, prefix ? `${prefix}.${k}` : k));
  return [[prefix, value]];
}

const enLeaves = leaves(en as unknown as Json);
const msLeaves = leaves(ms as unknown as Json);

describe('English and Malay copy', () => {
  it('have exactly the same keys and list lengths', () => {
    expect(msLeaves.map(([k]) => k)).toEqual(enLeaves.map(([k]) => k));
  });

  it('have no empty strings', () => {
    for (const [key, value] of [...enLeaves, ...msLeaves]) {
      if (typeof value === 'string') expect(value.trim(), key).not.toBe('');
    }
  });

  it('contain no em dashes or en dashes', () => {
    for (const [key, value] of [...enLeaves, ...msLeaves]) {
      if (typeof value === 'string') expect(findDashes(value), key).toEqual([]);
    }
  });

  it('use no exclamation marks (brand voice)', () => {
    for (const [key, value] of [...enLeaves, ...msLeaves]) {
      if (typeof value === 'string') expect(value, key).not.toContain('!');
    }
  });

  it('are actually translated (Malay differs from English in most strings)', () => {
    const same = enLeaves.filter(([k, v], i) => typeof v === 'string' && v === msLeaves[i][1]);
    // Names, numbers, quote numbers and a few loanwords legitimately match.
    expect(same.length / enLeaves.length).toBeLessThan(0.15);
  });

  it('keep the system ids identical so anchors and analytics match', () => {
    expect(ms.systems.items.map((s) => s.id)).toEqual(en.systems.items.map((s) => s.id));
  });

  it('quote the starting price consistently', () => {
    expect(en.pricing.amount).toBe('RM 499');
    expect(ms.pricing.amount).toBe('RM 499');
    expect(en.hero.priceLine).toContain('RM 499');
    expect(ms.hero.priceLine).toContain('RM 499');
  });
});

describe('Legal pages', () => {
  for (const doc of ['privacy', 'terms'] as const) {
    it(`${doc}: both languages have the same structure`, () => {
      const a = LEGAL[doc].en.sections.map((s) => [Boolean(s.heading), s.paragraphs?.length ?? 0, s.list?.length ?? 0]);
      const b = LEGAL[doc].ms.sections.map((s) => [Boolean(s.heading), s.paragraphs?.length ?? 0, s.list?.length ?? 0]);
      expect(b).toEqual(a);
    });

    it(`${doc}: no dashes`, () => {
      const text = JSON.stringify(LEGAL[doc]);
      expect(findDashes(text)).toEqual([]);
    });
  }
});
