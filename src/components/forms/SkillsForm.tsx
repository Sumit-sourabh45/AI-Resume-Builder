"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/useResumeStore";
import { Plus, Trash2, X, Wrench } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SkillsForm() {
  const { resume, addSkillCategory, updateSkillCategory, removeSkillCategory, addSkill, removeSkill } =
    useResumeStore();
  const [newSkills, setNewSkills] = useState<Record<string, string>>({});

  const handleAddSkill = (categoryId: string) => {
    const skill = newSkills[categoryId]?.trim();
    if (skill) {
      addSkill(categoryId, skill);
      setNewSkills((prev) => ({ ...prev, [categoryId]: "" }));
    }
  };

  const handleKeyDown = (categoryId: string, e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill(categoryId);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.25rem" }}>
            Skills
          </h2>
          <p style={{ fontSize: "0.8125rem", color: "#64748b" }}>
            Group your skills by category for better organization.
          </p>
        </div>
        <button onClick={addSkillCategory} className="btn-add">
          <Plus style={{ width: "14px", height: "14px" }} />
          Add Category
        </button>
      </div>

      {resume.skills.length === 0 && (
        <div className="empty-state">
          <Wrench />
          <p>No skills added yet.</p>
          <button onClick={addSkillCategory}>+ Add your first skill category</button>
        </div>
      )}

      <AnimatePresence mode="popLayout">
        {resume.skills.map((cat) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="form-card"
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
              <input
                type="text"
                value={cat.category}
                onChange={(e) => updateSkillCategory(cat.id, { category: e.target.value })}
                placeholder="e.g., Programming Languages, Frameworks..."
                className="form-input"
                style={{ fontWeight: 500 }}
              />
              <button onClick={() => removeSkillCategory(cat.id)} className="btn-delete" style={{ flexShrink: 0 }}>
                <Trash2 style={{ width: "14px", height: "14px" }} />
              </button>
            </div>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginBottom: "0.75rem" }}>
              {cat.items.map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                  <button onClick={() => removeSkill(cat.id, skill)}>
                    <X style={{ width: "12px", height: "12px" }} />
                  </button>
                </span>
              ))}
            </div>

            {/* Add skill input */}
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                type="text"
                value={newSkills[cat.id] || ""}
                onChange={(e) => setNewSkills((prev) => ({ ...prev, [cat.id]: e.target.value }))}
                onKeyDown={(e) => handleKeyDown(cat.id, e)}
                placeholder="Type a skill and press Enter"
                className="form-input"
                style={{ fontSize: "0.8125rem" }}
              />
              <button onClick={() => handleAddSkill(cat.id)} className="btn-add" style={{ flexShrink: 0 }}>
                Add
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
