import type { Profile, Skill, TimelineEntry, Project, PortfolioImageItem } from './types';

export type SectionId = 'home' | 'about' | 'skills' | 'portfolio' | 'contact';

export interface SiteData {
  profile: Pick<Profile, 'email' | 'socials'>;
  experience: TimelineEntry[];
  organization: TimelineEntry[];
  education: TimelineEntry[];
  skills: Skill[];
  projects: Project[];
  certificates: PortfolioImageItem[];
  awards: PortfolioImageItem[];
}

export interface Visibility {
  groups: Record<string, boolean>;
  sections: Record<SectionId, boolean>;
  /** Navbar links in fixed order, only for rendered sections. */
  navLinks: SectionId[];
}

export const SECTION_ORDER: SectionId[] = ['home', 'about', 'skills', 'portfolio', 'contact'];

const filled = (s: string | undefined): boolean => (s ?? '').trim() !== '';

export function computeVisibility(data: SiteData): Visibility {
  const s = data.profile.socials;
  const groups: Record<string, boolean> = {
    experience: data.experience.length > 0,
    organization: data.organization.length > 0,
    education: data.education.length > 0,
    skills: data.skills.length > 0,
    projects: data.projects.length > 0,
    certificates: data.certificates.length > 0,
    awards: data.awards.length > 0,
    email: filled(data.profile.email),
    socials: filled(s.instagram) || filled(s.linkedin) || filled(s.github),
  };

  const sections: Record<SectionId, boolean> = {
    home: true,
    about: groups.experience || groups.organization || groups.education,
    skills: groups.skills,
    portfolio: groups.projects || groups.certificates || groups.awards,
    contact: groups.email || groups.socials,
  };

  return {
    groups,
    sections,
    navLinks: SECTION_ORDER.filter((id) => sections[id]),
  };
}
