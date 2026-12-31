import { describe, it, expect } from 'vitest';
import { computeVisibility, type SiteData } from './visibility';

const empty: SiteData = {
  profile: { email: '', socials: { instagram: '', linkedin: '', github: '' } },
  experience: [],
  organization: [],
  education: [],
  skills: [],
  projects: [],
  certificates: [],
  awards: [],
};

describe('computeVisibility', () => {
  it('renders only Home when all data is empty', () => {
    const v = computeVisibility(empty);
    expect(v.navLinks).toEqual(['home']);
    expect(v.sections.about).toBe(false);
    expect(Object.values(v.groups).some(Boolean)).toBe(false);
  });

  it('shows a section and link when one group has items, in fixed order', () => {
    const v = computeVisibility({
      ...empty,
      education: [{ title: 'S1' }],
      awards: [{ id: 'a', title: { id: 'a', en: 'a' }, description: { id: 'a', en: 'a' }, image: 'a.webp' }],
    });
    expect(v.groups.education).toBe(true);
    expect(v.groups.projects).toBe(false);
    expect(v.navLinks).toEqual(['home', 'about', 'portfolio']);
  });

  it('shows Contact when only one social link is set', () => {
    const v = computeVisibility({
      ...empty,
      profile: { email: '', socials: { instagram: '', linkedin: '', github: 'x' } },
    });
    expect(v.navLinks).toEqual(['home', 'contact']);
  });
});
