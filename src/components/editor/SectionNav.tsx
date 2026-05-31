"use client";

import { useResumeStore } from "@/store/useResumeStore";
import { SectionId } from "@/types/resume";
import {
  User,
  FileText,
  GraduationCap,
  Briefcase,
  Wrench,
  FolderKanban,
} from "lucide-react";

const sections: { id: SectionId; label: string; icon: React.ElementType }[] = [
  { id: "personal", label: "Personal", icon: User },
  { id: "summary", label: "Summary", icon: FileText },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Projects", icon: FolderKanban },
];

export default function SectionNav() {
  const { activeSection, setActiveSection } = useResumeStore();

  return (
    <nav style={{ display: "flex", gap: "2px", overflowX: "auto" }}>
      {sections.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.375rem",
              padding: "0.5rem 0.75rem",
              borderRadius: "0.5rem",
              fontSize: "0.8125rem",
              fontWeight: 500,
              whiteSpace: "nowrap",
              border: "none",
              cursor: "pointer",
              transition: "all 0.15s",
              background: isActive ? "rgba(37, 99, 235, 0.12)" : "transparent",
              color: isActive ? "#60a5fa" : "#64748b",
              outline: isActive ? "1px solid rgba(59, 130, 246, 0.2)" : "none",
            }}
          >
            <section.icon style={{ width: "15px", height: "15px" }} />
            {section.label}
          </button>
        );
      })}
    </nav>
  );
}
