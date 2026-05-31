"use client";

import { useResumeStore } from "@/store/useResumeStore";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Link2,
  Code2,
  Globe,
} from "lucide-react";

export default function PersonalInfoForm() {
  const { resume, updatePersonalInfo } = useResumeStore();
  const info = resume.personalInfo;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.25rem" }}>
          Personal Information
        </h2>
        <p style={{ fontSize: "0.8125rem", color: "#64748b" }}>
          Basic details that appear at the top of your resume.
        </p>
      </div>

      {/* Full Name */}
      <div>
        <label className="form-label">Full Name *</label>
        <div style={{ position: "relative" }}>
          <User
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "16px",
              height: "16px",
              color: "#475569",
            }}
          />
          <input
            type="text"
            value={info.fullName}
            onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
            placeholder="John Doe"
            className="form-input form-input-with-icon"
          />
        </div>
      </div>

      {/* Email & Phone */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label className="form-label">Email *</label>
          <div style={{ position: "relative" }}>
            <Mail
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                width: "16px",
                height: "16px",
                color: "#475569",
              }}
            />
            <input
              type="email"
              value={info.email}
              onChange={(e) => updatePersonalInfo({ email: e.target.value })}
              placeholder="john@example.com"
              className="form-input form-input-with-icon"
            />
          </div>
        </div>
        <div>
          <label className="form-label">Phone</label>
          <div style={{ position: "relative" }}>
            <Phone
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                width: "16px",
                height: "16px",
                color: "#475569",
              }}
            />
            <input
              type="tel"
              value={info.phone}
              onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
              placeholder="+1 (555) 123-4567"
              className="form-input form-input-with-icon"
            />
          </div>
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="form-label">Location</label>
        <div style={{ position: "relative" }}>
          <MapPin
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "16px",
              height: "16px",
              color: "#475569",
            }}
          />
          <input
            type="text"
            value={info.location}
            onChange={(e) => updatePersonalInfo({ location: e.target.value })}
            placeholder="New York, NY"
            className="form-input form-input-with-icon"
          />
        </div>
      </div>

      {/* Links */}
      <div>
        <p style={{ fontSize: "0.8125rem", fontWeight: 500, color: "#64748b", marginBottom: "0.75rem" }}>
          Online Profiles <span style={{ color: "#334155" }}>(optional)</span>
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={{ position: "relative" }}>
            <Link2
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                width: "16px",
                height: "16px",
                color: "#475569",
              }}
            />
            <input
              type="url"
              value={info.linkedin}
              onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })}
              placeholder="linkedin.com/in/johndoe"
              className="form-input form-input-with-icon"
            />
          </div>
          <div style={{ position: "relative" }}>
            <Code2
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                width: "16px",
                height: "16px",
                color: "#475569",
              }}
            />
            <input
              type="url"
              value={info.github}
              onChange={(e) => updatePersonalInfo({ github: e.target.value })}
              placeholder="github.com/johndoe"
              className="form-input form-input-with-icon"
            />
          </div>
          <div style={{ position: "relative" }}>
            <Globe
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                width: "16px",
                height: "16px",
                color: "#475569",
              }}
            />
            <input
              type="url"
              value={info.portfolio}
              onChange={(e) => updatePersonalInfo({ portfolio: e.target.value })}
              placeholder="johndoe.com"
              className="form-input form-input-with-icon"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
