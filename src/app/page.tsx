"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  FileText,
  Eye,
  Download,
  ArrowRight,
  Zap,
  Palette,
  Brain,
} from "lucide-react";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: {
    transition: { staggerChildren: 0.08 },
  },
};

const features = [
  {
    icon: Brain,
    title: "Smart Summaries",
    description:
      "Generate professional summaries and career objectives with a single click. Save hours of writing.",
    color: "#3b82f6",
  },
  {
    icon: Eye,
    title: "Real-Time Preview",
    description:
      "See your resume update instantly as you type. What you see is exactly what you get.",
    color: "#8b5cf6",
  },
  {
    icon: Palette,
    title: "Beautiful Templates",
    description:
      "Choose from professionally designed templates — Classic, Modern, and Minimal styles.",
    color: "#ec4899",
  },
  {
    icon: Download,
    title: "Export as PDF",
    description:
      "Download your polished resume as a perfectly formatted PDF, ready to send to employers.",
    color: "#f59e0b",
  },
];

const steps = [
  {
    number: "01",
    title: "Enter Your Details",
    description:
      "Fill in your personal info, education, experience, skills, and projects.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Customize & Enhance",
    description:
      "Choose a template, auto-generate your summary, and fine-tune every detail.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Download & Apply",
    description:
      "Export your professional resume as PDF and start applying to dream jobs.",
    icon: Zap,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: "#020617" }}>
      {/* Ambient background */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-10%",
            left: "15%",
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "10%",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
      </div>

      {/* Navigation */}
      <nav
        className="glass"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div
              className="gradient-bg"
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FileText style={{ width: "16px", height: "16px", color: "white" }} />
            </div>
            <span style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.025em", color: "#f1f5f9" }}>
              Resume<span className="gradient-text">Craft</span>
            </span>
          </div>
          <Link
            href="/editor"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.5rem 1.25rem",
              borderRadius: "9999px",
              background: "#2563eb",
              color: "white",
              fontSize: "0.875rem",
              fontWeight: 500,
              textDecoration: "none",
              transition: "all 0.2s",
            }}
          >
            Get Started
            <ArrowRight style={{ width: "16px", height: "16px" }} />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <motion.section
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: "8rem",
          paddingBottom: "5rem",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
        }}
        initial="initial"
        animate="animate"
        variants={stagger}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="glass-light"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.375rem 1rem",
              borderRadius: "9999px",
              fontSize: "0.875rem",
              color: "#94a3b8",
              marginBottom: "2rem",
            }}
          >
            <Sparkles style={{ width: "16px", height: "16px", color: "#a78bfa" }} />
            Smart Resume Builder
          </motion.div>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.05 }}
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              marginBottom: "1.5rem",
              color: "#f1f5f9",
            }}
          >
            Build Your Perfect
            <br />
            <span className="gradient-text">Resume in Minutes</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              fontSize: "1.125rem",
              color: "#64748b",
              maxWidth: "600px",
              margin: "0 auto 2.5rem",
              lineHeight: 1.7,
            }}
          >
            Create stunning, professional resumes with smart summaries,
            real-time preview, and beautiful templates. No design skills needed.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "1rem",
            }}
          >
            <Link
              href="/editor"
              className="glow"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "1rem 2rem",
                borderRadius: "9999px",
                background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                color: "white",
                fontWeight: 600,
                fontSize: "1.0625rem",
                textDecoration: "none",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
            >
              <Sparkles style={{ width: "18px", height: "18px" }} />
              Start Building — It&apos;s Free
            </Link>
            <a
              href="#features"
              className="glass-light"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "1rem 2rem",
                borderRadius: "9999px",
                color: "#94a3b8",
                fontWeight: 500,
                fontSize: "1.0625rem",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
            >
              Learn More
              <ArrowRight style={{ width: "18px", height: "18px" }} />
            </a>
          </motion.div>

          {/* Mini resume previews */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ marginTop: "4rem", position: "relative" }}
          >
            <div className="gradient-border">
              <div
                className="glass"
                style={{ borderRadius: "16px", padding: "1.5rem" }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "1rem",
                  }}
                >
                  {/* Classic preview */}
                  <div
                    style={{
                      background: "white",
                      borderRadius: "12px",
                      padding: "1rem",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                    }}
                  >
                    <div style={{ height: "12px", width: "60%", background: "#1e293b", borderRadius: "4px", marginBottom: "6px" }} />
                    <div style={{ height: "8px", width: "40%", background: "#cbd5e1", borderRadius: "3px", marginBottom: "12px" }} />
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      <div style={{ height: "5px", width: "100%", background: "#e2e8f0", borderRadius: "2px" }} />
                      <div style={{ height: "5px", width: "80%", background: "#e2e8f0", borderRadius: "2px" }} />
                      <div style={{ height: "5px", width: "90%", background: "#e2e8f0", borderRadius: "2px" }} />
                    </div>
                    <div style={{ height: "8px", width: "50%", background: "#2563eb", borderRadius: "3px", marginTop: "10px" }} />
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "6px" }}>
                      <div style={{ height: "5px", width: "100%", background: "#e2e8f0", borderRadius: "2px" }} />
                      <div style={{ height: "5px", width: "65%", background: "#e2e8f0", borderRadius: "2px" }} />
                    </div>
                  </div>
                  {/* Modern preview */}
                  <div
                    style={{
                      background: "white",
                      borderRadius: "12px",
                      overflow: "hidden",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                      display: "flex",
                    }}
                  >
                    <div style={{ width: "35%", background: "#1e293b", padding: "0.75rem" }}>
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#3b82f6", marginBottom: "8px" }} />
                      <div style={{ height: "6px", width: "80%", background: "#334155", borderRadius: "2px", marginBottom: "4px" }} />
                      <div style={{ height: "4px", width: "60%", background: "#334155", borderRadius: "2px", marginBottom: "12px" }} />
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "3px" }}>
                        <div style={{ height: "12px", width: "45%", background: "#334155", borderRadius: "3px" }} />
                        <div style={{ height: "12px", width: "40%", background: "#334155", borderRadius: "3px" }} />
                      </div>
                    </div>
                    <div style={{ flex: 1, padding: "0.75rem" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <div style={{ height: "5px", width: "100%", background: "#e2e8f0", borderRadius: "2px" }} />
                        <div style={{ height: "5px", width: "85%", background: "#e2e8f0", borderRadius: "2px" }} />
                        <div style={{ height: "5px", width: "70%", background: "#e2e8f0", borderRadius: "2px" }} />
                      </div>
                    </div>
                  </div>
                  {/* Minimal preview */}
                  <div
                    style={{
                      background: "white",
                      borderRadius: "12px",
                      padding: "1rem",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                    }}
                  >
                    <div style={{ height: "14px", width: "70%", background: "#1e293b", borderRadius: "4px", margin: "0 auto 6px" }} />
                    <div style={{ height: "6px", width: "50%", background: "#cbd5e1", borderRadius: "3px", margin: "0 auto 12px" }} />
                    <div style={{ height: "1px", background: "#e2e8f0", marginBottom: "10px" }} />
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      <div style={{ height: "5px", width: "100%", background: "#e2e8f0", borderRadius: "2px" }} />
                      <div style={{ height: "5px", width: "75%", background: "#e2e8f0", borderRadius: "2px" }} />
                    </div>
                    <div style={{ height: "1px", background: "#e2e8f0", margin: "10px 0" }} />
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      <div style={{ height: "5px", width: "90%", background: "#e2e8f0", borderRadius: "2px" }} />
                      <div style={{ height: "5px", width: "60%", background: "#e2e8f0", borderRadius: "2px" }} />
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "2rem",
                    marginTop: "1rem",
                    fontSize: "0.75rem",
                    color: "#64748b",
                  }}
                >
                  <span>Classic</span>
                  <span>Modern</span>
                  <span>Minimal</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features */}
      <section
        id="features"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "5rem 1.5rem",
        }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <motion.div
            style={{ textAlign: "center", marginBottom: "3.5rem" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 700,
                marginBottom: "1rem",
                color: "#f1f5f9",
              }}
            >
              Everything You Need to{" "}
              <span className="gradient-text">Stand Out</span>
            </h2>
            <p style={{ color: "#64748b", fontSize: "1.0625rem", maxWidth: "550px", margin: "0 auto" }}>
              Powerful features that make resume building effortless.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="glass-light"
                style={{
                  borderRadius: "16px",
                  padding: "1.75rem",
                  transition: "background 0.2s",
                  cursor: "default",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: `${feature.color}20`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.25rem",
                  }}
                >
                  <feature.icon style={{ width: "24px", height: "24px", color: feature.color }} />
                </div>
                <h3 style={{ fontSize: "1.0625rem", fontWeight: 600, marginBottom: "0.5rem", color: "#f1f5f9" }}>
                  {feature.title}
                </h3>
                <p style={{ color: "#64748b", fontSize: "0.9375rem", lineHeight: 1.6 }}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          padding: "5rem 1.5rem",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <motion.div
            style={{ textAlign: "center", marginBottom: "3.5rem" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 700,
                marginBottom: "1rem",
                color: "#f1f5f9",
              }}
            >
              Three Simple <span className="gradient-text">Steps</span>
            </h2>
            <p style={{ color: "#64748b", fontSize: "1.0625rem" }}>
              From blank page to polished resume in minutes.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2rem",
            }}
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                style={{ textAlign: "center", position: "relative" }}
              >
                <div
                  style={{
                    fontSize: "3.5rem",
                    fontWeight: 900,
                    color: "rgba(30, 41, 59, 0.5)",
                    lineHeight: 1,
                    marginBottom: "1rem",
                  }}
                >
                  {step.number}
                </div>
                <div
                  className="glass-light"
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.25rem",
                  }}
                >
                  <step.icon style={{ width: "24px", height: "24px", color: "#60a5fa" }} />
                </div>
                <h3 style={{ fontSize: "1.0625rem", fontWeight: 600, marginBottom: "0.5rem", color: "#f1f5f9" }}>
                  {step.title}
                </h3>
                <p style={{ color: "#64748b", fontSize: "0.9375rem", lineHeight: 1.6 }}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          padding: "5rem 1.5rem",
        }}
      >
        <motion.div
          style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="gradient-border">
            <div
              className="glass"
              style={{
                borderRadius: "16px",
                padding: "3.5rem 2.5rem",
              }}
            >
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                  fontWeight: 700,
                  marginBottom: "1rem",
                  color: "#f1f5f9",
                }}
              >
                Ready to Build Your{" "}
                <span className="gradient-text">Dream Resume</span>?
              </h2>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "1.0625rem",
                  marginBottom: "2rem",
                  maxWidth: "500px",
                  margin: "0 auto 2rem",
                  lineHeight: 1.7,
                }}
              >
                Join thousands of job seekers who have landed their dream jobs
                with our resume builder.
              </p>
              <Link
                href="/editor"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "1rem 2rem",
                  borderRadius: "9999px",
                  background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                  color: "white",
                  fontWeight: 600,
                  fontSize: "1.0625rem",
                  textDecoration: "none",
                  transition: "transform 0.2s",
                }}
              >
                <Sparkles style={{ width: "18px", height: "18px" }} />
                Create Your Resume Now
                <ArrowRight style={{ width: "18px", height: "18px" }} />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer
        style={{
          position: "relative",
          zIndex: 1,
          padding: "1.5rem",
          borderTop: "1px solid rgba(30, 41, 59, 0.5)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div
              className="gradient-bg"
              style={{
                width: "24px",
                height: "24px",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FileText style={{ width: "12px", height: "12px", color: "white" }} />
            </div>
            <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#f1f5f9" }}>
              Resume<span className="gradient-text">Craft</span>
            </span>
          </div>
          <p style={{ fontSize: "0.8125rem", color: "#475569" }}>
            © {new Date().getFullYear()} ResumeCraft. Free forever.
          </p>
        </div>
      </footer>
    </div>
  );
}
