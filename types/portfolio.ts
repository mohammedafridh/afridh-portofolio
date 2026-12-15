import type { StaticImageData } from 'next/image';

export type NavSectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'linkedin' | 'email' | 'whatsapp';
  label: string;
  href: string;
  external: boolean;
}

export interface AboutHighlight {
  id: string;
  title: string;
  description: string;
  iconName: 'award' | 'layers' | 'rocket';
  accent: 'primary' | 'secondary';
}

export type SkillCategoryAccent = 'primary' | 'secondary';

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'globe' | 'terminal' | 'database' | 'network' | 'cloud' | 'shield';
  accent: SkillCategoryAccent;
  skills: string[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  dotAccent: 'primary' | 'secondary' | 'outline';
  highlights?: string[];
  summary?: string;
}

export interface ProjectTechTag {
  label: string;
  accent?: 'primary' | 'secondary';
}

export interface ProjectEntry {
  id: string;
  status:string,
  title: string;
  demoUrl:string,
  type:string,
  description: string;
  image: StaticImageData;
  imageAlt: string;
  technologies: ProjectTechTag[];
  githubUrl: string;
  featuredWide?: boolean;
  architectureSummary: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}
