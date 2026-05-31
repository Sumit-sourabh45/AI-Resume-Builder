"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/useResumeStore";
import { Plus, Trash2, FolderKanban, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectsForm() {
  const { resume, addProject, updateProject, removeProject } = useResumeStore();
  const [newTech, setNewTech] = useState<Record<string, string>>({});

  const handleAddTech = (projectId: string) => {
    const tech = newTech[projectId]?.trim();
    if (tech) {
      const project = resume.projects.find((p) => p.id === projectId);
      if (project) {
        updateProject(projectId, { technologies: [...project.technologies, tech] });
      }
      setNewTech((prev) => ({ ...prev, [projectId]: "" }));
    }
  };

  const handleRemoveTech = (projectId: string, tech: string) => {
    const project = resume.projects.find((p) => p.id === projectId);
    if (project) {
      updateProject(projectId, { technologies: project.technologies.filter((t) => t !== tech) });
    }
  };

  const handleKeyDown = (projectId: string, e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTech(projectId);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.25rem" }}>
            Projects
          </h2>
          <p style={{ fontSize: "0.8125rem", color: "#64748b" }}>
            Showcase your notable projects and contributions.
          </p>
        </div>
        <button onClick={addProject} className="btn-add">
          <Plus style={{ width: "14px", height: "14px" }} />
          Add
        </button>
      </div>

      {resume.projects.length === 0 && (
        <div className="empty-state">
          <FolderKanban />
          <p>No projects added yet.</p>
          <button onClick={addProject}>+ Add your first project</button>
        </div>
      )}

      <AnimatePresence mode="popLayout">
        {resume.projects.map((proj, index) => (
          <motion.div
            key={proj.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="form-card"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "1rem",
              }}
            >
              <span style={{ fontSize: "0.8125rem", fontWeight: 500, color: "#64748b" }}>
                Project #{index + 1}
              </span>
              <button onClick={() => removeProject(proj.id)} className="btn-delete">
                <Trash2 style={{ width: "14px", height: "14px" }} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <div>
                <label className="form-label">Project Name</label>
                <input
                  type="text"
                  value={proj.name}
                  onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                  placeholder="E-commerce Platform"
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">
                  Link <span style={{ color: "#334155", fontWeight: 400 }}>(optional)</span>
                </label>
                <input
                  type="url"
                  value={proj.link}
                  onChange={(e) => updateProject(proj.id, { link: e.target.value })}
                  placeholder="https://github.com/..."
                  className="form-input"
                />
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <label className="form-label">Description</label>
                <textarea
                  value={proj.description}
                  onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                  placeholder="Built a full-stack e-commerce platform with real-time inventory management..."
                  rows={3}
                  className="form-input"
                  style={{ resize: "none", fontSize: "0.8125rem" }}
                />
              </div>
            </div>

            {/* Technologies */}
            <div style={{ marginTop: "0.75rem" }}>
              <label className="form-label">Technologies Used</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginBottom: "0.5rem" }}>
                {proj.technologies.map((tech) => (
                  <span key={tech} className="tag tag-accent">
                    {tech}
                    <button onClick={() => handleRemoveTech(proj.id, tech)}>
                      <X style={{ width: "12px", height: "12px" }} />
                    </button>
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input
                  type="text"
                  value={newTech[proj.id] || ""}
                  onChange={(e) => setNewTech((prev) => ({ ...prev, [proj.id]: e.target.value }))}
                  onKeyDown={(e) => handleKeyDown(proj.id, e)}
                  placeholder="React, Node.js... (press Enter)"
                  className="form-input"
                  style={{ fontSize: "0.8125rem" }}
                />
                <button onClick={() => handleAddTech(proj.id)} className="btn-add" style={{ flexShrink: 0 }}>
                  Add
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
