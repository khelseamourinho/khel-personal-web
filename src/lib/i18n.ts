import type { Lang, Localized, LocalizedRich, RichText } from './types';

/** Returns text[lang] if non-empty after trimming, else the other language's value, else "". */
export function pickText(text: Localized, lang: Lang): string {
  const other: Lang = lang === 'id' ? 'en' : 'id';
  if (text[lang]?.trim()) return text[lang];
  if (text[other]?.trim()) return text[other];
  return '';
}

/** Title that is either a plain string (same in both languages) or a Localized object. */
export function pickTitle(title: string | Localized, lang: Lang): string {
  return typeof title === 'string' ? title.trim() : pickText(title, lang);
}

/** Trims; for arrays also drops blank items. Returns "" or [] when nothing is left. */
function cleanRich(value: RichText | undefined): RichText {
  if (Array.isArray(value)) return value.filter((s) => typeof s === 'string' && s.trim()).map((s) => s.trim());
  return typeof value === 'string' ? value.trim() : '';
}

const isEmptyRich = (v: RichText) => (Array.isArray(v) ? v.length === 0 : v === '');

/** Returns the chosen language's text (paragraph or list), else the other language's, else "". */
export function pickRich(text: LocalizedRich, lang: Lang): RichText {
  const other: Lang = lang === 'id' ? 'en' : 'id';
  const primary = cleanRich(text[lang]);
  if (!isEmptyRich(primary)) return primary;
  const fallback = cleanRich(text[other]);
  return isEmptyRich(fallback) ? '' : fallback;
}
