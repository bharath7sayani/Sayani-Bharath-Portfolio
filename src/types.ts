export interface ResearchPaper {
  id: string;
  title: string;
  journal: string;
  date: string;
  badge?: string;
  abstract: string;
  contribution: string;
  methodology: string;
  architecture: string;
  focusArea: string;
  highlights: { label: string; value: string }[];
  doi?: string;
  pdfUrl: string;
  bibtex: string;
  githubUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'ai' | 'robotics' | 'web' | 'research';
  badge?: string;
  shortDesc: string;
  problem: string;
  solution: string;
  highlights: string[];
  techStack: string[];
  architecture: string;
  results: string;
  githubUrl: string;
  liveUrl?: string;
  paperUrl?: string;
  featured: boolean;
  image?: string;
}

export interface SkillItem {
  name: string;
  level?: number;
  iconName?: string;
  tag?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  techStack: string[];
  type: 'internship' | 'academic' | 'leadership';
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  coursework: string[];
  highlights: string[];
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  date: string;
  description: string;
  awardBadge: string;
  icon: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  verifyUrl: string;
  credentialId?: string;
}
