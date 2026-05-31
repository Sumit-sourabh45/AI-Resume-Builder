"use client";

import { ResumeData } from "@/types/resume";
import {
  Mail,
  Phone,
  MapPin,
  Link2,
  Code2,
  Globe,
  ExternalLink,
} from "lucide-react";

function formatDate(date: string): string {
  if (!date) return "";
  const [year, month] = date.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${months[parseInt(month) - 1]} ${year}`;
}

export default function ClassicTemplate({ resume }: { resume: ResumeData }) {
  const { personalInfo, summary, education, experience, skills, projects } = resume;

  return (
    <div className="resume-page p-8 text-[11px] leading-relaxed" style={{ fontFamily: "'Merriweather', Georgia, serif" }}>
      {/* Header */}
      <header className="text-center pb-4 border-b-2 border-gray-800 mb-4">
        <h1 className="text-2xl font-bold text-gray-900 tracking-wide mb-1">
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div className="flex items-center justify-center flex-wrap gap-x-4 gap-y-1 text-gray-600 text-[10px]">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {personalInfo.location}
            </span>
          )}
        </div>
        <div className="flex items-center justify-center flex-wrap gap-x-4 gap-y-1 text-gray-600 text-[10px] mt-1">
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1">
              <Link2 className="w-3 h-3" />
              {personalInfo.linkedin}
            </span>
          )}
          {personalInfo.github && (
            <span className="flex items-center gap-1">
              <Code2 className="w-3 h-3" />
              {personalInfo.github}
            </span>
          )}
          {personalInfo.portfolio && (
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3" />
              {personalInfo.portfolio}
            </span>
          )}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
            Work Experience
          </h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900">{exp.position || "Position"}</h3>
                    <p className="text-gray-600 italic">{exp.company}{exp.location ? `, ${exp.location}` : ""}</p>
                  </div>
                  <span className="text-gray-500 text-[10px] whitespace-nowrap">
                    {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.bullets.filter(b => b.trim()).length > 0 && (
                  <ul className="mt-1 ml-4 space-y-0.5 list-disc text-gray-700">
                    {exp.bullets.filter(b => b.trim()).map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
            Education
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{edu.institution || "Institution"}</h3>
                  <p className="text-gray-600">
                    {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                    {edu.gpa ? ` • GPA: ${edu.gpa}` : ""}
                  </p>
                </div>
                <span className="text-gray-500 text-[10px] whitespace-nowrap">
                  {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
            Skills
          </h2>
          <div className="space-y-1">
            {skills.map((cat) => (
              <div key={cat.id}>
                <span className="font-bold text-gray-900">{cat.category || "Category"}: </span>
                <span className="text-gray-700">{cat.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
            Projects
          </h2>
          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-gray-900">{proj.name || "Project"}</h3>
                  {proj.link && (
                    <ExternalLink className="w-3 h-3 text-gray-400" />
                  )}
                </div>
                {proj.description && (
                  <p className="text-gray-700 mt-0.5">{proj.description}</p>
                )}
                {proj.technologies.length > 0 && (
                  <p className="text-gray-500 text-[10px] mt-0.5 italic">
                    Technologies: {proj.technologies.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
