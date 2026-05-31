"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/useResumeStore";
import { Sparkles, Loader2 } from "lucide-react";

export default function SummaryForm() {
  const { resume, setSummary } = useResumeStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState("");

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGenError("");

    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "summary",
          context: {
            name: resume.personalInfo.fullName,
            experience: resume.experience.map((e) => ({
              position: e.position,
              company: e.company,
              bullets: e.bullets,
            })),
            skills: resume.skills.flatMap((s) => s.items),
            education: resume.education.map((e) => ({
              degree: e.degree,
              field: e.field,
              institution: e.institution,
            })),
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || "Failed to generate summary");
      }

      const data = await response.json();
      setSummary(data.text);
    } catch (err) {
      setGenError(
        err instanceof Error ? err.message : "Failed to generate summary. Please check your API key configuration in .env.local and try again."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.25rem" }}>
          Professional Summary
        </h2>
        <p style={{ fontSize: "0.8125rem", color: "#64748b" }}>
          A brief overview of your qualifications and career goals.
        </p>
      </div>

      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "0.375rem",
          }}
        >
          <label className="form-label" style={{ marginBottom: 0 }}>
            Summary
          </label>
          <span style={{ fontSize: "0.75rem", color: "#475569" }}>
            {resume.summary.length}/500
          </span>
        </div>
        <textarea
          value={resume.summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Results-driven software engineer with 5+ years of experience building scalable web applications..."
          rows={6}
          maxLength={500}
          className="form-input"
          style={{ resize: "none", lineHeight: 1.7 }}
        />
      </div>

      {/* Smart Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className="btn-glow"
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
          padding: "0.75rem 1.25rem",
          borderRadius: "0.75rem",
          background: "linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)",
          color: "white",
          fontWeight: 500,
          fontSize: "0.9375rem",
          border: "none",
          cursor: isGenerating ? "not-allowed" : "pointer",
          opacity: isGenerating ? 0.7 : 1,
          transition: "opacity 0.2s",
        }}
      >
        {isGenerating ? (
          <>
            <Loader2 style={{ width: "16px", height: "16px", animation: "spin 1s linear infinite" }} />
            Generating...
          </>
        ) : (
          <>
            <Sparkles style={{ width: "16px", height: "16px" }} />
            Auto-Generate Summary
          </>
        )}
      </button>

      {genError && (
        <p
          style={{
            fontSize: "0.8125rem",
            color: "#f87171",
            background: "rgba(239, 68, 68, 0.1)",
            borderRadius: "0.5rem",
            padding: "0.75rem 1rem",
          }}
        >
          {genError}
        </p>
      )}

      <p style={{ fontSize: "0.75rem", color: "#475569", lineHeight: 1.6 }}>
        💡 Tip: Fill in your experience and skills first for a more personalized
        auto-generated summary.
      </p>
    </div>
  );
}
