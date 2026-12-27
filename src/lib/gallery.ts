export interface GallerySplit<T> {
  visible: T[];
  rest: T[];
  showMore: boolean;
}

export const DEFAULT_GALLERY_LIMIT = 5;

export function splitGallery<T>(
  items: T[],
  limit: number = DEFAULT_GALLERY_LIMIT,
): GallerySplit<T> {
  const n = Math.max(0, Math.floor(limit));
  return {
    visible: items.slice(0, n),
    rest: items.slice(n),
    showMore: items.length > n,
  };
}
