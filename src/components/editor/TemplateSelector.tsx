"use client";

import { useResumeStore } from "@/store/useResumeStore";
import { TemplateId } from "@/types/resume";

const templates: { id: TemplateId; name: string }[] = [
  { id: "classic", name: "Classic" },
  { id: "modern", name: "Modern" },
  { id: "minimal", name: "Minimal" },
];

export default function TemplateSelector() {
  const { resume, setTemplate } = useResumeStore();

  return (
    <div
      style={{
        display: "flex",
        gap: "2px",
        background: "rgba(15, 23, 42, 0.5)",
        borderRadius: "8px",
        padding: "3px",
      }}
    >
      {templates.map((template) => {
        const isActive = resume.templateId === template.id;
        return (
          <button
            key={template.id}
            onClick={() => setTemplate(template.id)}
            style={{
              padding: "0.375rem 0.75rem",
              borderRadius: "6px",
              fontSize: "0.75rem",
              fontWeight: 500,
              border: "none",
              cursor: "pointer",
              transition: "all 0.15s",
              background: isActive ? "rgba(37, 99, 235, 0.2)" : "transparent",
              color: isActive ? "#93c5fd" : "#64748b",
            }}
          >
            {template.name}
          </button>
        );
      })}
    </div>
  );
}
