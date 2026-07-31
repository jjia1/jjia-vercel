export interface ProjectHighlight {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  description?: string;
  year?: string;
  status?: string;
  categories: string[];
  technologies: string[];
  highlights?: ProjectHighlight[];
  github?: string;
  externalUrl?: string;
  publicationUrl?: string;
  featured: boolean;
}

export interface Publication {
  title: string;
  authors: string[];
  venue?: string;
  year?: string;
  abstract?: string;
  url?: string;
  doi?: string;
  featured: boolean;
}

export interface Experience {
  organization: string;
  role: string;
  startDate: string;
  endDate?: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  technologies?: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}
