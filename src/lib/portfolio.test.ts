import { describe, expect, it } from 'vitest';
import { computeVisibility, type SiteData } from './visibility';
import { splitGallery } from './gallery';
import {
  clampPage,
  itemImageUrl,
  nextPreloadPage,
  pageLabel,
  projectPageUrl,
  projectThumbUrl,
  validateImageItems,
  validateProjects,
} from './portfolio';

const CDN = 'https://cdn.example.com/';
const text = { id: 'a', en: 'b' };

describe('portfolio urls', () => {
  it('builds project thumb and page urls', () => {
    expect(projectThumbUrl('project-1', CDN)).toBe('https://cdn.example.com/projects/project-1/project-1.webp');
    expect(projectPageUrl('project-1', 3, CDN)).toBe('https://cdn.example.com/projects/project-1/page-3.webp');
  });
  it('joins CDN paths and keeps public/ paths', () => {
    expect(itemImageUrl('awards/award-1.webp', CDN)).toBe('https://cdn.example.com/awards/award-1.webp');
    expect(itemImageUrl('/portfolio/x.svg', CDN)).toBe('/portfolio/x.svg');
  });
});

describe('portfolio validation', () => {
  it('accepts good data', () => {
    expect(validateProjects([{ id: 'p', title: text, description: { id: '', en: 'x' }, pages: 0 }])).toHaveLength(1);
    expect(validateImageItems([{ id: 'c', title: text, description: text, image: 'a.webp' }], 'awards.json')).toHaveLength(1);
    expect(validateProjects([])).toEqual([]);
  });
  it('rejects bad projects', () => {
    const ok = { id: 'p', title: text, description: text, pages: 2 };
    expect(() => validateProjects({})).toThrow(/array/);
    expect(() => validateProjects([{ ...ok, id: ' ' }])).toThrow(/"id"/);
    expect(() => validateProjects([{ ...ok, pages: -1 }])).toThrow(/pages/);
    expect(() => validateProjects([{ ...ok, pages: 1.5 }])).toThrow(/pages/);
    expect(() => validateProjects([{ ...ok, title: { id: '', en: ' ' } }])).toThrow(/title/);
    expect(() => validateProjects([{ ...ok, description: undefined }])).toThrow(/description/);
  });
  it('rejects bad image items', () => {
    const ok = { id: 'c', title: text, description: text, image: 'a.webp' };
    expect(() => validateImageItems([{ ...ok, image: '' }], 'certificates.json')).toThrow(/certificates.json.*image/);
    expect(() => validateImageItems([{ ...ok, image: 5 }], 'awards.json')).toThrow(/image/);
    expect(() => validateImageItems([null], 'awards.json')).toThrow(/object/);
  });
});

describe('pager logic', () => {
  it('clamps pages', () => {
    expect(clampPage(0, 5)).toBe(1);
    expect(clampPage(9, 5)).toBe(5);
    expect(clampPage(3, 5)).toBe(3);
    expect(clampPage(2, 0)).toBe(1);
  });
  it('labels and preloads', () => {
    expect(pageLabel(2, 7)).toBe('2 / 7');
    expect(nextPreloadPage(1, 3)).toBe(2);
    expect(nextPreloadPage(3, 3)).toBeNull();
    expect(nextPreloadPage(1, 0)).toBeNull();
  });
});

describe('gallery and visibility', () => {
  it('splitGallery still limits to 5', () => {
    const r = splitGallery([1, 2, 3, 4, 5, 6, 7]);
    expect(r.visible).toHaveLength(5);
    expect(r.rest).toEqual([6, 7]);
    expect(r.showMore).toBe(true);
  });
  it('hides portfolio when all groups are empty', () => {
    const data: SiteData = {
      profile: { email: '', socials: { instagram: '', linkedin: '', github: '' } },
      experience: [], organization: [], education: [], skills: [],
      projects: [], certificates: [], awards: [],
    };
    expect(computeVisibility(data).sections.portfolio).toBe(false);
    expect(computeVisibility(data).navLinks).not.toContain('portfolio');
    data.awards = [{ id: 'a', title: text, description: text, image: 'x' }];
    expect(computeVisibility(data).sections.portfolio).toBe(true);
  });
});
