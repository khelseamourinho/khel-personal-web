import { describe, it, expect } from 'vitest';
import { pickText } from './i18n';
import { parseLang, parseTheme } from './prefs';

describe('pickText', () => {
  it('uses the chosen language', () => {
    expect(pickText({ id: 'Halo', en: 'Hi' }, 'en')).toBe('Hi');
  });
  it('falls back to the other language when empty or blank', () => {
    expect(pickText({ id: 'Halo', en: '  ' }, 'en')).toBe('Halo');
    expect(pickText({ id: '', en: 'Hi' }, 'id')).toBe('Hi');
  });
  it('returns empty string when both are empty', () => {
    expect(pickText({ id: '', en: '' }, 'id')).toBe('');
  });
});

describe('parseLang / parseTheme', () => {
  it('accepts valid values', () => {
    expect(parseLang('en')).toBe('en');
    expect(parseTheme('light')).toBe('light');
  });
  it('defaults on null or invalid', () => {
    expect(parseLang(null)).toBe('id');
    expect(parseLang('fr')).toBe('id');
    expect(parseTheme(null)).toBe('dark');
    expect(parseTheme('blue')).toBe('dark');
  });
});
