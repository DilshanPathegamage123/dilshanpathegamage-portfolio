export interface ExperienceRole {
  role: string;
  start: string;
  end: string;
  current: boolean;
  bullets: string[];
  tech: string[];
}

/** One company, with its roles listed newest first. */
export interface ExperienceEntry {
  company: string;
  companyUrl?: string;
  summary?: string;
  roles: ExperienceRole[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  dateLabel?: string;
  summary: string;
  description: string[];
  highlights?: string[];
  metrics?: { label: string; value: string }[];
  tech: string[];
  cover?: string;
  gallery?: string[];
  video?: string;
  links: ProjectLink[];
  fromCv: boolean;
  placeholder?: boolean;
}

export interface Achievement {
  title: string;
  event: string;
  result: string;
  year: string;
  icon: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  start: string;
  end: string;
  honors: string[];
}
