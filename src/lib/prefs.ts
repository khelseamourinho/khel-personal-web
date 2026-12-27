import type { Lang, Theme } from './types';

export const DEFAULT_LANG: Lang = 'id';
export const DEFAULT_THEME: Theme = 'dark';

export function parseLang(stored: string | null): Lang {
  return stored === 'id' || stored === 'en' ? stored : DEFAULT_LANG;
}

export function parseTheme(stored: string | null): Theme {
  return stored === 'dark' || stored === 'light' ? stored : DEFAULT_THEME;
}
