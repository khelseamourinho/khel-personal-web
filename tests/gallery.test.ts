import { describe, it, expect } from 'vitest';
import { splitGallery } from '../src/lib/gallery';

describe('splitGallery', () => {
  it('shows all items and no button for 5 or fewer', () => {
    const r = splitGallery([1, 2, 3, 4, 5]);
    expect(r).toEqual({ visible: [1, 2, 3, 4, 5], rest: [], showMore: false });
  });

  it('splits after 5 items and enables Show more', () => {
    const r = splitGallery([1, 2, 3, 4, 5, 6, 7]);
    expect(r.visible).toEqual([1, 2, 3, 4, 5]);
    expect(r.rest).toEqual([6, 7]);
    expect(r.showMore).toBe(true);
  });

  it('handles an empty list', () => {
    expect(splitGallery([])).toEqual({ visible: [], rest: [], showMore: false });
  });
});
