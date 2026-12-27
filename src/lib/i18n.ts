import type { Lang, Localized } from './types';

/** Returns text[lang] if non-empty after trimming, else the other language's value, else "". */
export function pickText(text: Localized, lang: Lang): string {
  const other: Lang = lang === 'id' ? 'en' : 'id';
  if (text[lang]?.trim()) return text[lang];
  if (text[other]?.trim()) return text[other];
  return '';
}
