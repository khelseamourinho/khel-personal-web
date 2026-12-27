/** Joins base and path with exactly one "/" between them. */
export function mediaUrl(base: string, path: string): string {
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}
