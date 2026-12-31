import { describe, it, expect } from 'vitest';
import { pickText, pickRich, pickTitle } from './i18n';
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

describe('pickRich', () => {
  it('returns a string or a list as given', () => {
    expect(pickRich({ id: 'Halo', en: ['a', 'b'] }, 'id')).toBe('Halo');
    expect(pickRich({ id: 'Halo', en: ['a', 'b'] }, 'en')).toEqual(['a', 'b']);
  });
  it('falls back when blank or an empty list', () => {
    expect(pickRich({ id: ' ', en: ['a'] }, 'id')).toEqual(['a']);
    expect(pickRich({ id: ['x'], en: [] }, 'en')).toEqual(['x']);
    expect(pickRich({ id: ['', '  '], en: 'Hi' }, 'id')).toBe('Hi');
  });
  it('drops blank list items', () => {
    expect(pickRich({ id: ['a', '', ' b '], en: '' }, 'id')).toEqual(['a', 'b']);
  });
  it('returns empty string when both are empty', () => {
    expect(pickRich({ id: '', en: [] }, 'id')).toBe('');
  });
});

describe('pickTitle', () => {
  it('returns a plain string as is', () => {
    expect(pickTitle('SAP', 'en')).toBe('SAP');
  });
  it('picks from Localized with fallback', () => {
    expect(pickTitle({ id: 'Web', en: 'Website' }, 'en')).toBe('Website');
    expect(pickTitle({ id: 'Web', en: '' }, 'en')).toBe('Web');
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
