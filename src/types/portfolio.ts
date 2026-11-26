// ============================================================
// Portfolio Type Definitions — M3 & M4.1 Full Fidelity
// ============================================================

export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
  label?: string;
}

export interface Profile {
  name: string;
  surname: string;
  title: string;
  headlineRole: string;
  bio: string;
  bioExtended?: string;
  email: string;
  location: string;
  basedIn: string;
  avatarUrl: string;
  passPhotoUrl: string;
  degreeLabel: string;
  degreeGpa: string;
  university: string;
  creditsLabel: string;
  focusArea: string;
  classOf: string;
  socialLinks: SocialLink[];
  highlights: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  division?: string;
  type: string;
  period: string;
  startDate: string;
  endDate: string | "present";
  description: string;
  responsibilities?: string[];
  tags: string[];
  badgeColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageBadge?: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  abstract: string;
  authors: string[];
  year: number;
  badge: string;
  badgeColor?: string;
  journal?: string;
  conference?: string;
  url?: string;
  linkText?: string;
  statusLabel?: string;
  tags: string[];
  benchmarks: {
    title: string;
    metrics: string;
    details: string;
  };
}

export interface ProjectItem {
  id: string;
  projectNumber: string;
  categoryBadge: string;
  title: string;
  period: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  repoUrl?: string;
  demoUrl?: string;
  detailsUrl?: string;
  tags: string[];
  featured: boolean;
  benchmark: {
    title: string;
    highlight: string;
    details: string;
  };
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  startYear: number;
  endYear: number | "present";
  gpa: string;
  credits: string;
  honors: string;
  description: string;
  coursework: string[];
  honorsList: {
    id: string;
    title: string;
    category: string;
    date: string;
    description: string;
  }[];
}

export type CredentialCategory =
  | "PROFESSIONAL COMPETENCY"
  | "TRAINING & BOOTCAMP"
  | "PROJECT COMPLETION"
  | "ACADEMIC ACHIEVEMENT"
  | "LANGUAGE PROFICIENCY"
  | "RESEARCH PUBLICATION";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  icon: string;
  description: string;
  category: CredentialCategory;
  credentialUrl?: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  organization: string;
  category: string;
  period: string;
  locationTag: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ExpertiseCategory {
  id: string;
  number: string;
  title: string;
  icon: string;
  description: string;
  skills: string[];
}
