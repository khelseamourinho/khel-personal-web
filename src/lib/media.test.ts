import { describe, expect, it } from 'vitest';
import { getApiBaseUrl, getCdnBaseUrl } from './env';
import { mediaUrl } from './media';

describe('mediaUrl', () => {
  it('uses exactly one slash', () => {
    const want = 'https://cdn.x.id/a/b.webp';
    expect(mediaUrl('https://cdn.x.id', 'a/b.webp')).toBe(want);
    expect(mediaUrl('https://cdn.x.id/', 'a/b.webp')).toBe(want);
    expect(mediaUrl('https://cdn.x.id', '/a/b.webp')).toBe(want);
    expect(mediaUrl('https://cdn.x.id/', '/a/b.webp')).toBe(want);
  });
});

describe('base url readers', () => {
  it('read from env and trim trailing slash', () => {
    expect(getCdnBaseUrl({ PUBLIC_CDN_BASE_URL: 'https://c.id/' })).toBe('https://c.id');
    expect(getApiBaseUrl({ PUBLIC_API_BASE_URL: 'https://a.id' })).toBe('https://a.id');
  });
  it('throw when missing', () => {
    expect(() => getCdnBaseUrl({})).toThrow(/PUBLIC_CDN_BASE_URL/);
    expect(() => getApiBaseUrl({ PUBLIC_API_BASE_URL: ' ' })).toThrow(/PUBLIC_API_BASE_URL/);
  });
});
