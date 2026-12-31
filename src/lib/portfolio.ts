import { mediaUrl } from './media';
import type { PortfolioImageItem, Project } from './types';

/** Card image of a project: {CDN}/projects/{id}/{id}.webp */
export function projectThumbUrl(id: string, cdnBase: string): string {
  return mediaUrl(cdnBase, `projects/${id}/${id}.webp`);
}

/** Detail page n (1-based): {CDN}/projects/{id}/page-{n}.webp */
export function projectPageUrl(id: string, n: number, cdnBase: string): string {
  return mediaUrl(cdnBase, `projects/${id}/page-${n}.webp`);
}

/** Certificate/award image. A leading "/" means a file in public/; otherwise a path under the CDN. */
export function itemImageUrl(path: string, cdnBase: string): string {
  return path.startsWith('/') ? path : mediaUrl(cdnBase, path);
}

const hasText = (v: unknown): boolean =>
  typeof v === 'object' &&
  v !== null &&
  [(v as any).id, (v as any).en].some((x) => typeof x === 'string' && x.trim() !== '') &&
  [(v as any).id, (v as any).en].every((x) => x === undefined || typeof x === 'string');

function checkCommon(raw: unknown, file: string, i: number): Record<string, unknown> {
  const where = `${file}: item #${i + 1}`;
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) throw new Error(`${where} must be an object { ... }.`);
  const o = raw as Record<string, unknown>;
  if (typeof o.id !== 'string' || o.id.trim() === '') throw new Error(`${where} needs a non-empty "id" string.`);
  if (!hasText(o.title))
    throw new Error(`${where} ("${o.id}") needs "title" as { "id": "...", "en": "..." } with at least one language filled.`);
  if (!hasText(o.description))
    throw new Error(`${where} ("${o.id}") needs "description" as { "id": "...", "en": "..." } with at least one language filled.`);
  return o;
}

/** Throws a clear error when src/data/projects.json has the wrong shape. */
export function validateProjects(data: unknown): Project[] {
  if (!Array.isArray(data)) throw new Error('projects.json: the file must contain an array [ ... ] of projects.');
  data.forEach((raw, i) => {
    const o = checkCommon(raw, 'projects.json', i);
    if (typeof o.pages !== 'number' || !Number.isInteger(o.pages) || o.pages < 0)
      throw new Error(`projects.json: item #${i + 1} ("${o.id}") needs "pages" as an integer >= 0.`);
  });
  return data as Project[];
}

/** Throws a clear error when certificates.json or awards.json has the wrong shape. */
export function validateImageItems(data: unknown, file: string): PortfolioImageItem[] {
  if (!Array.isArray(data)) throw new Error(`${file}: the file must contain an array [ ... ].`);
  data.forEach((raw, i) => {
    const o = checkCommon(raw, file, i);
    if (typeof o.image !== 'string' || o.image.trim() === '')
      throw new Error(`${file}: item #${i + 1} ("${o.id}") needs "image" as a non-empty string path.`);
  });
  return data as PortfolioImageItem[];
}

/** Clamps a 1-based page number into [1, total]. Returns 1 when total < 1. */
export function clampPage(page: number, total: number): number {
  if (total < 1 || !Number.isFinite(page)) return 1;
  return Math.min(Math.max(Math.round(page), 1), Math.floor(total));
}

/** "n / N" indicator. */
export function pageLabel(page: number, total: number): string {
  return `${clampPage(page, total)} / ${Math.max(0, Math.floor(total))}`;
}

/** 1-based index of the page to preload after `page`, or null at the last page. */
export function nextPreloadPage(page: number, total: number): number | null {
  const p = clampPage(page, total);
  return total >= 1 && p < total ? p + 1 : null;
}
