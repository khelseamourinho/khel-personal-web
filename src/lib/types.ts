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
  title: string;
  subtitle?: string;
  period?: string;
  text?: Localized;
}

/** `icon` is a file in public/skills. */
export interface Skill {
  name: string;
  icon: string;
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
