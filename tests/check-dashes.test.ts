import { describe, expect, it } from 'vitest';
import { findDashes } from '../scripts/check-dashes.mjs';

describe('findDashes', () => {
  it('catches the literal characters', () => {
    expect(findDashes('a — b')).toHaveLength(1);
    expect(findDashes('1–2')).toHaveLength(1);
  });

  it('catches HTML entities in every spelling', () => {
    expect(findDashes('&mdash; &#8212; &#x2014; &ndash; &#8211; &#X2013;')).toHaveLength(6);
  });

  it('reports line and column', () => {
    const [hit] = findDashes('ok\nfine — here');
    expect(hit).toMatchObject({ line: 2, column: 6, name: 'em dash' });
  });

  it('leaves hyphens alone', () => {
    expect(findDashes('Q-2026-014, ops-nest.dev, 012-345 6789')).toEqual([]);
  });
});
