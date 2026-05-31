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

export default function ModernTemplate({ resume }: { resume: ResumeData }) {
  const { personalInfo, summary, education, experience, skills, projects } = resume;

  return (
    <div className="resume-page flex text-[11px] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Sidebar */}
      <aside className="w-[32%] bg-slate-800 text-white p-6 min-h-full">
        {/* Name */}
        <div className="mb-6 pb-4 border-b border-slate-600">
          <h1 className="text-xl font-bold leading-tight mb-1">
            {personalInfo.fullName || "Your Name"}
          </h1>
          {experience.length > 0 && experience[0].position && (
            <p className="text-slate-300 text-[10px]">{experience[0].position}</p>
          )}
        </div>

        {/* Contact */}
        <div className="mb-6">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-3">
            Contact
          </h2>
          <div className="space-y-2 text-slate-300 text-[10px]">
            {personalInfo.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-3 h-3 text-blue-400 shrink-0" />
                <span className="break-all">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3 text-blue-400 shrink-0" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-3 h-3 text-blue-400 shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center gap-2">
                <Link2 className="w-3 h-3 text-blue-400 shrink-0" />
                <span className="break-all">{personalInfo.linkedin}</span>
              </div>
            )}
            {personalInfo.github && (
              <div className="flex items-center gap-2">
                <Code2 className="w-3 h-3 text-blue-400 shrink-0" />
                <span className="break-all">{personalInfo.github}</span>
              </div>
            )}
            {personalInfo.portfolio && (
              <div className="flex items-center gap-2">
                <Globe className="w-3 h-3 text-blue-400 shrink-0" />
                <span className="break-all">{personalInfo.portfolio}</span>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-3">
              Skills
            </h2>
            <div className="space-y-3">
              {skills.map((cat) => (
                <div key={cat.id}>
                  <h3 className="font-semibold text-white text-[10px] mb-1">
                    {cat.category || "Category"}
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {cat.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded bg-slate-700 text-slate-300 text-[9px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-semibold text-white text-[10px]">
                    {edu.degree || "Degree"}{edu.field ? ` in ${edu.field}` : ""}
                  </h3>
                  <p className="text-slate-400 text-[9px]">{edu.institution}</p>
                  <p className="text-slate-500 text-[9px]">
                    {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                    {edu.gpa ? ` • GPA: ${edu.gpa}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Summary */}
        {summary && (
          <section className="mb-5">
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-blue-500" />
              About
            </h2>
            <p className="text-gray-600 leading-relaxed">{summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-5">
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-blue-500" />
              Experience
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-blue-100">
                  <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-blue-500" />
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-bold text-gray-900">{exp.position || "Position"}</h3>
                      <p className="text-blue-600 font-medium text-[10px]">
                        {exp.company}{exp.location ? ` • ${exp.location}` : ""}
                      </p>
                    </div>
                    <span className="text-gray-400 text-[10px] whitespace-nowrap ml-2">
                      {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.bullets.filter(b => b.trim()).length > 0 && (
                    <ul className="mt-1 ml-3 space-y-0.5 list-disc text-gray-600">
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

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-blue-500" />
              Projects
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900">{proj.name || "Project"}</h3>
                    {proj.link && <ExternalLink className="w-3 h-3 text-blue-400" />}
                  </div>
                  {proj.description && (
                    <p className="text-gray-600 mt-0.5">{proj.description}</p>
                  )}
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {proj.technologies.map((tech) => (
                        <span key={tech} className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 text-[9px] font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
