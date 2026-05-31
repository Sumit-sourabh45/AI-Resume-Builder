"use client";

import { useResumeStore } from "@/store/useResumeStore";
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  FileText,
  Save,
  Check,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

import SectionNav from "@/components/editor/SectionNav";
import TemplateSelector from "@/components/editor/TemplateSelector";
import PersonalInfoForm from "@/components/forms/PersonalInfoForm";
import SummaryForm from "@/components/forms/SummaryForm";
import EducationForm from "@/components/forms/EducationForm";
import ExperienceForm from "@/components/forms/ExperienceForm";
import SkillsForm from "@/components/forms/SkillsForm";
import ProjectsForm from "@/components/forms/ProjectsForm";

const LivePreview = dynamic(
  () => import("@/components/editor/LivePreview"),
  { ssr: false }
);

export default function EditorPage() {
  const { resume, activeSection, saveCurrentResume, setTitle } =
    useResumeStore();
  const [saved, setSaved] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      saveCurrentResume();
    }, 30000);
    return () => clearInterval(interval);
  }, [saveCurrentResume]);

  const handleSave = useCallback(() => {
    saveCurrentResume();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, [saveCurrentResume]);

  const handleDownloadPDF = useCallback(async () => {
    setDownloading(true);
    try {
      const { pdf } = await import("@react-pdf/renderer");

      let PDFDocument;
      switch (resume.templateId) {
        case "classic":
          PDFDocument = (await import("@/components/pdf/ClassicPDF")).default;
          break;
        case "modern":
          PDFDocument = (await import("@/components/pdf/ModernPDF")).default;
          break;
        case "minimal":
          PDFDocument = (await import("@/components/pdf/MinimalPDF")).default;
          break;
        default:
          PDFDocument = (await import("@/components/pdf/ModernPDF")).default;
      }

      const blob = await pdf(<PDFDocument resume={resume} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${resume.personalInfo.fullName || "resume"}_resume.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  }, [resume]);

  const renderActiveForm = () => {
    switch (activeSection) {
      case "personal":
        return <PersonalInfoForm />;
      case "summary":
        return <SummaryForm />;
      case "education":
        return <EducationForm />;
      case "experience":
        return <ExperienceForm />;
      case "skills":
        return <SkillsForm />;
      case "projects":
        return <ProjectsForm />;
      default:
        return <PersonalInfoForm />;
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#020617",
        color: "#f1f5f9",
      }}
    >
      {/* Header */}
      <header
        className="glass"
        style={{
          padding: "0.75rem 1rem",
          borderBottom: "1px solid rgba(51, 65, 85, 0.3)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          {/* Left: Back + title */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", minWidth: 0 }}>
            <Link
              href="/"
              className="btn-ghost"
              style={{ padding: "0.5rem", flexShrink: 0 }}
            >
              <ArrowLeft style={{ width: "16px", height: "16px" }} />
            </Link>
            <div
              className="gradient-bg"
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <FileText style={{ width: "14px", height: "14px", color: "white" }} />
            </div>
            <input
              type="text"
              value={resume.title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                background: "transparent",
                border: "none",
                color: "#f1f5f9",
                fontWeight: 600,
                fontSize: "0.9375rem",
                outline: "none",
                minWidth: 0,
                maxWidth: "200px",
              }}
            />
          </div>

          {/* Center: Template selector */}
          <div style={{ flexShrink: 0 }}>
            <TemplateSelector />
          </div>

          {/* Right: Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
            <button onClick={handleSave} className="btn-ghost">
              {saved ? (
                <Check style={{ width: "16px", height: "16px", color: "#4ade80" }} />
              ) : (
                <Save style={{ width: "16px", height: "16px" }} />
              )}
              <span>{saved ? "Saved!" : "Save"}</span>
            </button>
            <button
              onClick={handleDownloadPDF}
              disabled={downloading}
              className="btn-primary"
            >
              {downloading ? (
                <Loader2 style={{ width: "16px", height: "16px", animation: "spin 1s linear infinite" }} />
              ) : (
                <Download style={{ width: "16px", height: "16px" }} />
              )}
              <span>{downloading ? "Generating..." : "Download PDF"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main editor area */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden", minHeight: 0 }}>
        {/* Left Panel — Forms */}
        <div
          style={{
            width: "480px",
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            borderRight: "1px solid rgba(51, 65, 85, 0.3)",
            background: "rgba(15, 23, 42, 0.4)",
          }}
        >
          {/* Section nav */}
          <div
            style={{
              padding: "0.75rem 1rem",
              borderBottom: "1px solid rgba(51, 65, 85, 0.3)",
              flexShrink: 0,
            }}
          >
            <SectionNav />
          </div>
          {/* Form content */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "1.25rem",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
              >
                {renderActiveForm()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Panel — Live Preview */}
        <div
          style={{
            flex: 1,
            background: "rgba(15, 23, 42, 0.2)",
            minWidth: 0,
          }}
        >
          <LivePreview />
        </div>
      </div>
    </div>
  );
}
