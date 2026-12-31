import { mediaUrl } from './media';
import { pickRich } from './i18n';
import type { Lang, RichText, Skill } from './types';

const isEmptyRich = (v: RichText): boolean => (Array.isArray(v) ? v.length === 0 : v === '');

/** Long description for the dialog: detail[lang], detail[other], text[lang], text[other], else "". */
export function resolveDetail(skill: Skill, lang: Lang): RichText {
  const fromDetail = pickRich(skill.detail ?? { id: '', en: '' }, lang);
  if (!isEmptyRich(fromDetail)) return fromDetail;
  return pickRich(skill.text ?? { id: '', en: '' }, lang);
}

/** True when the skill has something to show in the dialog, in Indonesian or English. */
export function hasDetail(skill: Skill): boolean {
  return !isEmptyRich(resolveDetail(skill, 'id')) || !isEmptyRich(resolveDetail(skill, 'en'));
}

/** A leading "/" means a file in public/; anything else is a path under the CDN Base URL. */
export function skillImageUrl(path: string, cdnBase: string): string {
  return path.startsWith('/') ? path : mediaUrl(cdnBase, path);
}

const isText = (v: unknown): boolean => typeof v === 'string' || (Array.isArray(v) && v.every((s) => typeof s === 'string'));

/** Throws a clear error when src/data/skills.json has the wrong shape. */
export function validateSkills(data: unknown): Skill[] {
  if (!Array.isArray(data)) throw new Error('skills.json: the file must contain an array [ ... ] of skills.');
  data.forEach((raw, i) => {
    const where = `skills.json: skill #${i + 1}`;
    if (typeof raw !== 'object' || raw === null) throw new Error(`${where} must be an object { ... }.`);
    const s = raw as Record<string, unknown>;
    const t = s.title;
    const titleOk =
      (typeof t === 'string' && t.trim() !== '') ||
      (typeof t === 'object' && t !== null && [(t as any).id, (t as any).en].some((v) => typeof v === 'string' && v.trim() !== ''));
    if (!titleOk) throw new Error(`${where} needs a non-empty "title" (a string or { "id": "...", "en": "..." }).`);
    if (s.image !== undefined && (typeof s.image !== 'string' || s.image.trim() === ''))
      throw new Error(`${where} ("${JSON.stringify(t)}"): "image" must be a non-empty string path.`);
    for (const field of ['text', 'detail'] as const) {
      if (s[field] === undefined) continue;
      const x = s[field] as Record<string, unknown> | null;
      if (typeof x !== 'object' || x === null || Array.isArray(x) || !isText(x.id ?? '') || !isText(x.en ?? ''))
        throw new Error(
          `${where} ("${typeof t === 'string' ? t : ((t as any)?.id || (t as any)?.en)}"): "${field}" must be { "id": ..., "en": ... } where each value is a string or an array of strings ["a", "b"].`,
        );
    }
  });
  return data as Skill[];
}
