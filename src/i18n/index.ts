import en, { type Dict } from './en';
import ms from './ms';
import type { Lang } from '../consts';

const DICTS: Record<Lang, Dict> = { en, ms };

export type { Dict };

export function t(lang: Lang): Dict {
  return DICTS[lang];
}

/** The other language, for the switcher. */
export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'ms' : 'en';
}
