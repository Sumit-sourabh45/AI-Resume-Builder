"use client";

import { useResumeStore } from "@/store/useResumeStore";
import { Plus, Trash2, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function EducationForm() {
  const { resume, addEducation, updateEducation, removeEducation } =
    useResumeStore();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.25rem" }}>
            Education
          </h2>
          <p style={{ fontSize: "0.8125rem", color: "#64748b" }}>
            Your academic background and qualifications.
          </p>
        </div>
        <button onClick={addEducation} className="btn-add">
          <Plus style={{ width: "14px", height: "14px" }} />
          Add
        </button>
      </div>

      {resume.education.length === 0 && (
        <div className="empty-state">
          <GraduationCap />
          <p>No education added yet.</p>
          <button onClick={addEducation}>+ Add your first education</button>
        </div>
      )}

      <AnimatePresence mode="popLayout">
        {resume.education.map((edu, index) => (
          <motion.div
            key={edu.id}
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
                Education #{index + 1}
              </span>
              <button onClick={() => removeEducation(edu.id)} className="btn-delete">
                <Trash2 style={{ width: "14px", height: "14px" }} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <label className="form-label">Institution</label>
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                  placeholder="MIT, Stanford University..."
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">Degree</label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                  placeholder="Bachelor of Science"
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">Field of Study</label>
                <input
                  type="text"
                  value={edu.field}
                  onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                  placeholder="Computer Science"
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">Start Date</label>
                <input
                  type="month"
                  value={edu.startDate}
                  onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">End Date</label>
                <input
                  type="month"
                  value={edu.endDate}
                  onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">
                  GPA <span style={{ color: "#334155", fontWeight: 400 }}>(optional)</span>
                </label>
                <input
                  type="text"
                  value={edu.gpa}
                  onChange={(e) => updateEducation(edu.id, { gpa: e.target.value })}
                  placeholder="3.8/4.0"
                  className="form-input"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
