export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link: string;
}

export type TemplateId = "classic" | "modern" | "minimal";

export type SectionId =
  | "personal"
  | "summary"
  | "education"
  | "experience"
  | "skills"
  | "projects";

export interface ResumeData {
  id: string;
  title: string;
  templateId: TemplateId;
  personalInfo: PersonalInfo;
  summary: string;
  education: Education[];
  experience: Experience[];
  skills: SkillCategory[];
  projects: Project[];
  updatedAt: string;
}

export const defaultResumeData: ResumeData = {
  id: "",
  title: "Untitled Resume",
  templateId: "modern",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
  },
  summary: "",
  education: [],
  experience: [],
  skills: [],
  projects: [],
  updatedAt: new Date().toISOString(),
};

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}
