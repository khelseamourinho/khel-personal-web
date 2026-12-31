export type Lang = 'id' | 'en';
export type Theme = 'dark' | 'light';

export interface Localized {
  id: string;
  en: string;
}

export interface Profile {
  name: string;
  greeting: Localized;
  role: Localized;
  bio: Localized;
  email: string;
  socials: { instagram: string; linkedin: string; github: string };
}

export interface CvData {
  /** Path under the CDN Base URL. */
  pdf: string;
  pages: { image: string; width: number; height: number }[];
}

/** Used by experience, organization, and education. */
export interface TimelineEntry {
  /** Top line, bold: institution or organization name. */
  title: string;
  /** Second line, large bold: program, department, or role. */
  heading?: Localized;
  /** Third line, small: place, faculty, or parent institution. */
  place?: string;
  /** Small badge next to the place, for example "Undergraduate". */
  tag?: Localized;
  /** Right side of the top line, for example "2025" or "2025 - Present". */
  period?: Localized;
  /** Optional last line, for example "GPA: 3,98" or a short description. */
  text?: Localized;
}

/** A paragraph (string) or a bullet list (string[]). */
export type RichText = string | string[];

export interface LocalizedRich {
  id: RichText;
  en: RichText;
}

/** A skill card. `image` is square (1:1); a leading "/" means public/, otherwise the CDN. */
export interface Skill {
  title: string | Localized;
  image?: string;
  text?: LocalizedRich;
  /** Long description for the "More details" dialog. Falls back to `text` when empty. */
  detail?: LocalizedRich;
}

/** Used by projects, certificates, and awards. */
export interface GalleryItem {
  /** Path under the CDN Base URL. */
  image: string;
  /** Optional smaller file with the same aspect ratio. */
  thumb?: string;
  /** Full-size image dimensions. */
  width: number;
  height: number;
  text: Localized;
}
