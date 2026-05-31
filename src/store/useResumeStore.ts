"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  ResumeData,
  defaultResumeData,
  generateId,
  Education,
  Experience,
  SkillCategory,
  Project,
  PersonalInfo,
  TemplateId,
  SectionId,
} from "@/types/resume";

interface ResumeStore {
  // Current resume being edited
  resume: ResumeData;
  // All saved resumes
  savedResumes: ResumeData[];
  // Active section in editor
  activeSection: SectionId;

  // Resume management
  createNewResume: () => void;
  loadResume: (id: string) => void;
  deleteResume: (id: string) => void;
  saveCurrentResume: () => void;

  // Section navigation
  setActiveSection: (section: SectionId) => void;

  // Template
  setTemplate: (templateId: TemplateId) => void;

  // Title
  setTitle: (title: string) => void;

  // Personal Info
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;

  // Summary
  setSummary: (summary: string) => void;

  // Education
  addEducation: () => void;
  updateEducation: (id: string, data: Partial<Education>) => void;
  removeEducation: (id: string) => void;

  // Experience
  addExperience: () => void;
  updateExperience: (id: string, data: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addBullet: (experienceId: string) => void;
  updateBullet: (experienceId: string, index: number, text: string) => void;
  removeBullet: (experienceId: string, index: number) => void;

  // Skills
  addSkillCategory: () => void;
  updateSkillCategory: (id: string, data: Partial<SkillCategory>) => void;
  removeSkillCategory: (id: string) => void;
  addSkill: (categoryId: string, skill: string) => void;
  removeSkill: (categoryId: string, skill: string) => void;

  // Projects
  addProject: () => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  removeProject: (id: string) => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      resume: { ...defaultResumeData, id: generateId() },
      savedResumes: [],
      activeSection: "personal",

      createNewResume: () => {
        const state = get();
        // Save current resume if it has content
        if (state.resume.personalInfo.fullName) {
          const existing = state.savedResumes.findIndex(
            (r) => r.id === state.resume.id
          );
          const updated = {
            ...state.resume,
            updatedAt: new Date().toISOString(),
          };
          const newSaved =
            existing >= 0
              ? state.savedResumes.map((r) =>
                  r.id === updated.id ? updated : r
                )
              : [...state.savedResumes, updated];
          set({
            resume: { ...defaultResumeData, id: generateId() },
            savedResumes: newSaved,
            activeSection: "personal",
          });
        } else {
          set({
            resume: { ...defaultResumeData, id: generateId() },
            activeSection: "personal",
          });
        }
      },

      loadResume: (id: string) => {
        const state = get();
        const found = state.savedResumes.find((r) => r.id === id);
        if (found) {
          set({ resume: { ...found }, activeSection: "personal" });
        }
      },

      deleteResume: (id: string) => {
        set((state) => ({
          savedResumes: state.savedResumes.filter((r) => r.id !== id),
        }));
      },

      saveCurrentResume: () => {
        set((state) => {
          const updated = {
            ...state.resume,
            updatedAt: new Date().toISOString(),
          };
          const existing = state.savedResumes.findIndex(
            (r) => r.id === updated.id
          );
          const newSaved =
            existing >= 0
              ? state.savedResumes.map((r) =>
                  r.id === updated.id ? updated : r
                )
              : [...state.savedResumes, updated];
          return { resume: updated, savedResumes: newSaved };
        });
      },

      setActiveSection: (section) => set({ activeSection: section }),
      setTemplate: (templateId) =>
        set((state) => ({
          resume: { ...state.resume, templateId },
        })),
      setTitle: (title) =>
        set((state) => ({
          resume: { ...state.resume, title },
        })),

      updatePersonalInfo: (info) =>
        set((state) => ({
          resume: {
            ...state.resume,
            personalInfo: { ...state.resume.personalInfo, ...info },
          },
        })),

      setSummary: (summary) =>
        set((state) => ({
          resume: { ...state.resume, summary },
        })),

      // Education
      addEducation: () =>
        set((state) => ({
          resume: {
            ...state.resume,
            education: [
              ...state.resume.education,
              {
                id: generateId(),
                institution: "",
                degree: "",
                field: "",
                startDate: "",
                endDate: "",
                gpa: "",
              },
            ],
          },
        })),

      updateEducation: (id, data) =>
        set((state) => ({
          resume: {
            ...state.resume,
            education: state.resume.education.map((e) =>
              e.id === id ? { ...e, ...data } : e
            ),
          },
        })),

      removeEducation: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            education: state.resume.education.filter((e) => e.id !== id),
          },
        })),

      // Experience
      addExperience: () =>
        set((state) => ({
          resume: {
            ...state.resume,
            experience: [
              ...state.resume.experience,
              {
                id: generateId(),
                company: "",
                position: "",
                location: "",
                startDate: "",
                endDate: "",
                current: false,
                bullets: [""],
              },
            ],
          },
        })),

      updateExperience: (id, data) =>
        set((state) => ({
          resume: {
            ...state.resume,
            experience: state.resume.experience.map((e) =>
              e.id === id ? { ...e, ...data } : e
            ),
          },
        })),

      removeExperience: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            experience: state.resume.experience.filter((e) => e.id !== id),
          },
        })),

      addBullet: (experienceId) =>
        set((state) => ({
          resume: {
            ...state.resume,
            experience: state.resume.experience.map((e) =>
              e.id === experienceId
                ? { ...e, bullets: [...e.bullets, ""] }
                : e
            ),
          },
        })),

      updateBullet: (experienceId, index, text) =>
        set((state) => ({
          resume: {
            ...state.resume,
            experience: state.resume.experience.map((e) =>
              e.id === experienceId
                ? {
                    ...e,
                    bullets: e.bullets.map((b, i) => (i === index ? text : b)),
                  }
                : e
            ),
          },
        })),

      removeBullet: (experienceId, index) =>
        set((state) => ({
          resume: {
            ...state.resume,
            experience: state.resume.experience.map((e) =>
              e.id === experienceId
                ? { ...e, bullets: e.bullets.filter((_, i) => i !== index) }
                : e
            ),
          },
        })),

      // Skills
      addSkillCategory: () =>
        set((state) => ({
          resume: {
            ...state.resume,
            skills: [
              ...state.resume.skills,
              { id: generateId(), category: "", items: [] },
            ],
          },
        })),

      updateSkillCategory: (id, data) =>
        set((state) => ({
          resume: {
            ...state.resume,
            skills: state.resume.skills.map((s) =>
              s.id === id ? { ...s, ...data } : s
            ),
          },
        })),

      removeSkillCategory: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            skills: state.resume.skills.filter((s) => s.id !== id),
          },
        })),

      addSkill: (categoryId, skill) =>
        set((state) => ({
          resume: {
            ...state.resume,
            skills: state.resume.skills.map((s) =>
              s.id === categoryId
                ? { ...s, items: [...s.items, skill] }
                : s
            ),
          },
        })),

      removeSkill: (categoryId, skill) =>
        set((state) => ({
          resume: {
            ...state.resume,
            skills: state.resume.skills.map((s) =>
              s.id === categoryId
                ? { ...s, items: s.items.filter((i) => i !== skill) }
                : s
            ),
          },
        })),

      // Projects
      addProject: () =>
        set((state) => ({
          resume: {
            ...state.resume,
            projects: [
              ...state.resume.projects,
              {
                id: generateId(),
                name: "",
                description: "",
                technologies: [],
                link: "",
              },
            ],
          },
        })),

      updateProject: (id, data) =>
        set((state) => ({
          resume: {
            ...state.resume,
            projects: state.resume.projects.map((p) =>
              p.id === id ? { ...p, ...data } : p
            ),
          },
        })),

      removeProject: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            projects: state.resume.projects.filter((p) => p.id !== id),
          },
        })),
    }),
    {
      name: "ai-resume-builder-storage",
    }
  )
);
