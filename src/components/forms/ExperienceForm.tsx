"use client";

import { useResumeStore } from "@/store/useResumeStore";
import { Plus, Trash2, Briefcase, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ExperienceForm() {
  const {
    resume,
    addExperience,
    updateExperience,
    removeExperience,
    addBullet,
    updateBullet,
    removeBullet,
  } = useResumeStore();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.25rem" }}>
            Work Experience
          </h2>
          <p style={{ fontSize: "0.8125rem", color: "#64748b" }}>
            Your professional work history and accomplishments.
          </p>
        </div>
        <button onClick={addExperience} className="btn-add">
          <Plus style={{ width: "14px", height: "14px" }} />
          Add
        </button>
      </div>

      {resume.experience.length === 0 && (
        <div className="empty-state">
          <Briefcase />
          <p>No experience added yet.</p>
          <button onClick={addExperience}>+ Add your first experience</button>
        </div>
      )}

      <AnimatePresence mode="popLayout">
        {resume.experience.map((exp, index) => (
          <motion.div
            key={exp.id}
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
                Experience #{index + 1}
              </span>
              <button onClick={() => removeExperience(exp.id)} className="btn-delete">
                <Trash2 style={{ width: "14px", height: "14px" }} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <div>
                <label className="form-label">Job Title</label>
                <input
                  type="text"
                  value={exp.position}
                  onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                  placeholder="Software Engineer"
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">Company</label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                  placeholder="Google, Apple..."
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">Location</label>
                <input
                  type="text"
                  value={exp.location}
                  onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                  placeholder="San Francisco, CA"
                  className="form-input"
                />
              </div>
              <div style={{ display: "flex", alignItems: "flex-end" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", paddingBottom: "0.625rem" }}>
                  <input
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                    style={{ width: "16px", height: "16px", accentColor: "#3b82f6" }}
                  />
                  <span style={{ fontSize: "0.8125rem", color: "#cbd5e1" }}>Currently working here</span>
                </label>
              </div>
              <div>
                <label className="form-label">Start Date</label>
                <input
                  type="month"
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                  className="form-input"
                />
              </div>
              {!exp.current && (
                <div>
                  <label className="form-label">End Date</label>
                  <input
                    type="month"
                    value={exp.endDate}
                    onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                    className="form-input"
                  />
                </div>
              )}
            </div>

            {/* Bullet Points */}
            <div style={{ marginTop: "1rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "0.5rem",
                }}
              >
                <label className="form-label" style={{ marginBottom: 0 }}>
                  Key Achievements / Responsibilities
                </label>
                <button
                  onClick={() => addBullet(exp.id)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#60a5fa",
                    fontSize: "0.75rem",
                    cursor: "pointer",
                  }}
                >
                  + Add bullet
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {exp.bullets.map((bullet, bulletIndex) => (
                  <div key={bulletIndex} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ color: "#475569", fontSize: "0.875rem", flexShrink: 0 }}>•</span>
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) => updateBullet(exp.id, bulletIndex, e.target.value)}
                      placeholder="Developed a feature that increased user engagement by 25%..."
                      className="form-input"
                      style={{ fontSize: "0.8125rem" }}
                    />
                    {exp.bullets.length > 1 && (
                      <button
                        onClick={() => removeBullet(exp.id, bulletIndex)}
                        className="btn-delete"
                        style={{ flexShrink: 0 }}
                      >
                        <X style={{ width: "12px", height: "12px" }} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
