import { describe, it, expect } from 'vitest';
import { skillImageUrl, validateSkills } from './skills';

describe('skillImageUrl', () => {
  it('uses public/ for a leading slash', () => {
    expect(skillImageUrl('/skills/python.svg', 'https://cdn.x')).toBe('/skills/python.svg');
  });
  it('uses the CDN otherwise', () => {
    expect(skillImageUrl('skills/odoo-logo.webp', 'https://cdn.x/')).toBe('https://cdn.x/skills/odoo-logo.webp');
  });
});

describe('validateSkills', () => {
  it('accepts valid skills', () => {
    const ok = [
      { title: 'SAP', text: { id: ['a'], en: 'b' } },
      { title: { id: 'Web', en: 'Website' }, image: 'skills/x.webp' },
    ];
    expect(validateSkills(ok)).toBe(ok);
  });
  it('rejects bad shapes with a clear message', () => {
    expect(() => validateSkills({})).toThrow(/array/);
    expect(() => validateSkills([{ title: '' }])).toThrow(/title/);
    expect(() => validateSkills([{ title: 'A', image: 5 }])).toThrow(/image/);
    expect(() => validateSkills([{ title: 'A', text: { id: [1], en: '' } }])).toThrow(/text/);
    expect(() => validateSkills([{ title: 'A', text: 'x' }])).toThrow(/text/);
  });
});
