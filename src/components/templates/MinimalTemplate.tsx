"use client";

import { ResumeData } from "@/types/resume";
import { ExternalLink } from "lucide-react";

function formatDate(date: string): string {
  if (!date) return "";
  const [year, month] = date.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${months[parseInt(month) - 1]} ${year}`;
}

export default function MinimalTemplate({ resume }: { resume: ResumeData }) {
  const { personalInfo, summary, education, experience, skills, projects } = resume;

  return (
    <div className="resume-page p-10 text-[11px] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-3xl font-light text-gray-900 tracking-tight mb-2">
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div className="flex items-center flex-wrap gap-x-2 text-gray-500 text-[10px]">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.email && personalInfo.phone && <span>·</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.phone && personalInfo.location && <span>·</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
        <div className="flex items-center flex-wrap gap-x-2 text-gray-400 text-[10px] mt-0.5">
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.linkedin && personalInfo.github && <span>·</span>}
          {personalInfo.github && <span>{personalInfo.github}</span>}
          {personalInfo.github && personalInfo.portfolio && <span>·</span>}
          {personalInfo.portfolio && <span>{personalInfo.portfolio}</span>}
        </div>
        <div className="w-full h-px bg-gray-200 mt-4" />
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-5">
          <p className="text-gray-600 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-5">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-900">
                    {exp.position || "Position"}
                    <span className="font-normal text-gray-500"> at </span>
                    {exp.company || "Company"}
                  </h3>
                  <span className="text-gray-400 text-[10px] whitespace-nowrap ml-2">
                    {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.location && (
                  <p className="text-gray-400 text-[10px]">{exp.location}</p>
                )}
                {exp.bullets.filter(b => b.trim()).length > 0 && (
                  <ul className="mt-1.5 space-y-0.5 text-gray-600">
                    {exp.bullets.filter(b => b.trim()).map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-gray-300 mt-0.5">—</span>
                        <span>{bullet}</span>
                      </li>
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
        <section className="mb-5">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">
            Education
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <span className="font-semibold text-gray-900">
                    {edu.degree || "Degree"}{edu.field ? `, ${edu.field}` : ""}
                  </span>
                  <span className="text-gray-500"> — {edu.institution || "Institution"}</span>
                  {edu.gpa && <span className="text-gray-400 text-[10px]"> (GPA: {edu.gpa})</span>}
                </div>
                <span className="text-gray-400 text-[10px] whitespace-nowrap ml-2">
                  {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-5">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">
            Skills
          </h2>
          <div className="space-y-1">
            {skills.map((cat) => (
              <p key={cat.id} className="text-gray-700">
                <span className="font-medium text-gray-900">{cat.category || "Category"}</span>
                <span className="text-gray-400"> — </span>
                {cat.items.join(" · ")}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section>
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-semibold text-gray-900">{proj.name || "Project"}</h3>
                  {proj.link && <ExternalLink className="w-2.5 h-2.5 text-gray-400" />}
                </div>
                {proj.description && (
                  <p className="text-gray-600 mt-0.5">{proj.description}</p>
                )}
                {proj.technologies.length > 0 && (
                  <p className="text-gray-400 text-[10px] mt-0.5">
                    {proj.technologies.join(" · ")}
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
