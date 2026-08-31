export interface Project {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  focusTags: string[];
  liveUrl: string;
  color: string;
  gradient: string;
  accentIcon: string;
  highlights: string[];
  metrics?: string;
  role: string;
}

export interface SkillItem {
  name: string;
  level?: 'Advanced' | 'Proficient' | 'Familiar';
  icon?: string;
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  type: 'Full-Time' | 'Internship';
  summary: string;
  responsibilities: string[];
  skillsUsed: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  iconName: string;
  deliverables: string[];
  deliverableCategory: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  gradeOrFocus?: string;
  highlights: string[];
}

export interface PersonalStrength {
  title: string;
  description: string;
  iconName: string;
}
