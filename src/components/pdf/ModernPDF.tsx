import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { ResumeData } from "@/types/resume";

function formatDate(date: string): string {
  if (!date) return "";
  const [year, month] = date.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${months[parseInt(month) - 1]} ${year}`;
}

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    fontSize: 10,
    lineHeight: 1.5,
  },
  sidebar: {
    width: "32%",
    backgroundColor: "#1e293b",
    color: "#fff",
    padding: 20,
  },
  main: {
    flex: 1,
    padding: 20,
    color: "#1a1a1a",
  },
  // Sidebar styles
  name: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    marginBottom: 4,
    color: "#fff",
  },
  role: {
    fontSize: 9,
    color: "#94a3b8",
    marginBottom: 12,
  },
  sidebarSection: {
    marginBottom: 16,
  },
  sidebarTitle: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 2,
    color: "#60a5fa",
    marginBottom: 8,
  },
  contactItem: {
    fontSize: 8,
    color: "#cbd5e1",
    marginBottom: 4,
  },
  skillCategory: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    color: "#fff",
    marginBottom: 3,
  },
  skillTag: {
    fontSize: 8,
    color: "#94a3b8",
    backgroundColor: "#334155",
    padding: "2 5",
    borderRadius: 2,
    marginRight: 3,
    marginBottom: 3,
  },
  skillTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 3,
    marginBottom: 8,
  },
  eduDegree: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    color: "#fff",
  },
  eduInstitution: {
    fontSize: 8,
    color: "#94a3b8",
  },
  eduDate: {
    fontSize: 7,
    color: "#64748b",
    marginBottom: 8,
  },
  // Main content styles
  mainSection: {
    marginBottom: 14,
  },
  mainTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    color: "#1e293b",
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  titleBar: {
    width: 25,
    height: 2,
    backgroundColor: "#3b82f6",
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  position: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    color: "#1a1a1a",
  },
  company: {
    fontFamily: "Helvetica",
    fontSize: 9,
    color: "#3b82f6",
  },
  dateText: {
    fontSize: 8,
    color: "#94a3b8",
  },
  bullet: {
    flexDirection: "row",
    marginLeft: 10,
    marginBottom: 1,
  },
  bulletDot: {
    width: 10,
    fontSize: 10,
  },
  bulletText: {
    flex: 1,
    color: "#555",
    fontSize: 9,
  },
  summary: {
    color: "#555",
    fontSize: 9,
    lineHeight: 1.6,
  },
  projectName: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    color: "#1a1a1a",
  },
  projectDesc: {
    color: "#555",
    fontSize: 9,
  },
  techTag: {
    fontSize: 7,
    color: "#3b82f6",
    backgroundColor: "#eff6ff",
    padding: "1 4",
    borderRadius: 2,
    marginRight: 3,
    marginBottom: 2,
  },
  techTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 2,
    marginTop: 3,
  },
  experienceEntry: {
    marginBottom: 8,
    paddingLeft: 8,
    borderLeftWidth: 2,
    borderLeftColor: "#dbeafe",
  },
});

export default function ModernPDF({ resume }: { resume: ResumeData }) {
  const { personalInfo, summary, education, experience, skills, projects } = resume;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Sidebar */}
        <View style={styles.sidebar}>
          <Text style={styles.name}>
            {personalInfo.fullName || "Your Name"}
          </Text>
          {experience.length > 0 && experience[0].position && (
            <Text style={styles.role}>{experience[0].position}</Text>
          )}

          {/* Contact */}
          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarTitle}>Contact</Text>
            {personalInfo.email && (
              <Text style={styles.contactItem}>{personalInfo.email}</Text>
            )}
            {personalInfo.phone && (
              <Text style={styles.contactItem}>{personalInfo.phone}</Text>
            )}
            {personalInfo.location && (
              <Text style={styles.contactItem}>{personalInfo.location}</Text>
            )}
            {personalInfo.linkedin && (
              <Text style={styles.contactItem}>{personalInfo.linkedin}</Text>
            )}
            {personalInfo.github && (
              <Text style={styles.contactItem}>{personalInfo.github}</Text>
            )}
            {personalInfo.portfolio && (
              <Text style={styles.contactItem}>{personalInfo.portfolio}</Text>
            )}
          </View>

          {/* Skills */}
          {skills.length > 0 && (
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarTitle}>Skills</Text>
              {skills.map((cat) => (
                <View key={cat.id} style={{ marginBottom: 6 }}>
                  <Text style={styles.skillCategory}>
                    {cat.category || "Category"}
                  </Text>
                  <View style={styles.skillTags}>
                    {cat.items.map((skill) => (
                      <Text key={skill} style={styles.skillTag}>
                        {skill}
                      </Text>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* Education */}
          {education.length > 0 && (
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarTitle}>Education</Text>
              {education.map((edu) => (
                <View key={edu.id} style={{ marginBottom: 6 }}>
                  <Text style={styles.eduDegree}>
                    {edu.degree || "Degree"}
                    {edu.field ? ` in ${edu.field}` : ""}
                  </Text>
                  <Text style={styles.eduInstitution}>{edu.institution}</Text>
                  <Text style={styles.eduDate}>
                    {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                    {edu.gpa ? ` • GPA: ${edu.gpa}` : ""}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Main Content */}
        <View style={styles.main}>
          {/* Summary */}
          {summary ? (
            <View style={styles.mainSection}>
              <View style={styles.mainTitle}>
                <View style={styles.titleBar} />
                <Text>About</Text>
              </View>
              <Text style={styles.summary}>{summary}</Text>
            </View>
          ) : null}

          {/* Experience */}
          {experience.length > 0 ? (
            <View style={styles.mainSection}>
              <View style={styles.mainTitle}>
                <View style={styles.titleBar} />
                <Text>Experience</Text>
              </View>
              {experience.map((exp) => (
                <View key={exp.id} style={styles.experienceEntry}>
                  <View style={styles.entryHeader}>
                    <View>
                      <Text style={styles.position}>
                        {exp.position || "Position"}
                      </Text>
                      <Text style={styles.company}>
                        {exp.company}
                        {exp.location ? ` • ${exp.location}` : ""}
                      </Text>
                    </View>
                    <Text style={styles.dateText}>
                      {formatDate(exp.startDate)} —{" "}
                      {exp.current ? "Present" : formatDate(exp.endDate)}
                    </Text>
                  </View>
                  {exp.bullets
                    .filter((b) => b.trim())
                    .map((bullet, i) => (
                      <View key={i} style={styles.bullet}>
                        <Text style={styles.bulletDot}>•</Text>
                        <Text style={styles.bulletText}>{bullet}</Text>
                      </View>
                    ))}
                </View>
              ))}
            </View>
          ) : null}

          {/* Projects */}
          {projects.length > 0 ? (
            <View style={styles.mainSection}>
              <View style={styles.mainTitle}>
                <View style={styles.titleBar} />
                <Text>Projects</Text>
              </View>
              {projects.map((proj) => (
                <View key={proj.id} style={{ marginBottom: 6 }}>
                  <Text style={styles.projectName}>
                    {proj.name || "Project"}
                  </Text>
                  {proj.description ? (
                    <Text style={styles.projectDesc}>{proj.description}</Text>
                  ) : null}
                  {proj.technologies.length > 0 ? (
                    <View style={styles.techTags}>
                      {proj.technologies.map((tech) => (
                        <Text key={tech} style={styles.techTag}>
                          {tech}
                        </Text>
                      ))}
                    </View>
                  ) : null}
                </View>
              ))}
            </View>
          ) : null}
        </View>
      </Page>
    </Document>
  );
}
