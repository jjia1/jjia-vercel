export interface ProjectMetric {
  value: string;
  label: string;
  detail?: string;
}

export interface CaseStudySection {
  title: string;
  paragraphs: string[];
}

export interface Project {
  slug: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  thesis: string;
  year: string;
  status?: string;
  categories: string[];
  technologies: string[];
  metrics?: ProjectMetric[];
  sections: CaseStudySection[];
  featured: boolean;
  detailPage: boolean;
  github?: string;
  externalUrl?: string;
  publicationUrl?: string;
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year?: string;
  note?: string;
  url?: string;
}

export interface Experience {
  organization: string;
  role: string;
  period: string;
  summary: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}
