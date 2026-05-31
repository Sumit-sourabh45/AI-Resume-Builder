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
    padding: 40,
    fontFamily: "Helvetica",
    fontSize: 10,
    lineHeight: 1.6,
    color: "#1a1a1a",
  },
  header: {
    marginBottom: 16,
  },
  name: {
    fontSize: 26,
    fontFamily: "Helvetica",
    fontWeight: 300,
    letterSpacing: 0.5,
    color: "#1a1a1a",
    marginBottom: 6,
  },
  contactRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    fontSize: 9,
    color: "#888",
  },
  separator: {
    width: "100%",
    height: 0.5,
    backgroundColor: "#e5e5e5",
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 3,
    color: "#999",
    marginBottom: 8,
    marginTop: 14,
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 1,
  },
  position: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
  },
  atText: {
    fontFamily: "Helvetica",
    fontWeight: 300,
    color: "#888",
  },
  dateText: {
    fontSize: 8,
    color: "#999",
  },
  location: {
    fontSize: 8,
    color: "#999",
  },
  bullet: {
    flexDirection: "row",
    marginBottom: 1,
    marginTop: 2,
  },
  bulletDash: {
    width: 14,
    color: "#ccc",
    fontSize: 9,
  },
  bulletText: {
    flex: 1,
    color: "#555",
    fontSize: 9,
  },
  summary: {
    color: "#555",
    fontSize: 9,
    lineHeight: 1.7,
    marginBottom: 4,
  },
  eduEntry: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 3,
  },
  eduDegree: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
  },
  eduInstitution: {
    color: "#888",
    fontSize: 9,
  },
  eduGpa: {
    color: "#999",
    fontSize: 8,
  },
  skillRow: {
    marginBottom: 2,
  },
  skillCategory: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
  },
  skillDash: {
    color: "#ccc",
  },
  skillItems: {
    color: "#555",
    fontSize: 9,
  },
  projectName: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
  },
  projectDesc: {
    color: "#555",
    fontSize: 9,
  },
  projectTech: {
    color: "#999",
    fontSize: 8,
    marginTop: 1,
  },
  experienceEntry: {
    marginBottom: 8,
  },
  projectEntry: {
    marginBottom: 6,
  },
});

export default function MinimalPDF({ resume }: { resume: ResumeData }) {
  const { personalInfo, summary, education, experience, skills, projects } = resume;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>
            {personalInfo.fullName || "Your Name"}
          </Text>
          <View style={styles.contactRow}>
            {personalInfo.email && <Text>{personalInfo.email}</Text>}
            {personalInfo.email && personalInfo.phone && <Text>·</Text>}
            {personalInfo.phone && <Text>{personalInfo.phone}</Text>}
            {personalInfo.phone && personalInfo.location && <Text>·</Text>}
            {personalInfo.location && <Text>{personalInfo.location}</Text>}
          </View>
          <View style={[styles.contactRow, { marginTop: 2 }]}>
            {personalInfo.linkedin && <Text>{personalInfo.linkedin}</Text>}
            {personalInfo.linkedin && personalInfo.github && <Text>·</Text>}
            {personalInfo.github && <Text>{personalInfo.github}</Text>}
            {personalInfo.github && personalInfo.portfolio && <Text>·</Text>}
            {personalInfo.portfolio && <Text>{personalInfo.portfolio}</Text>}
          </View>
          <View style={styles.separator} />
        </View>

        {/* Summary */}
        {summary ? (
          <View>
            <Text style={styles.summary}>{summary}</Text>
          </View>
        ) : null}

        {/* Experience */}
        {experience.length > 0 ? (
          <View>
            <Text style={styles.sectionTitle}>Experience</Text>
            {experience.map((exp) => (
              <View key={exp.id} style={styles.experienceEntry}>
                <View style={styles.entryRow}>
                  <Text>
                    <Text style={styles.position}>
                      {exp.position || "Position"}
                    </Text>
                    <Text style={styles.atText}> at </Text>
                    <Text style={styles.position}>
                      {exp.company || "Company"}
                    </Text>
                  </Text>
                  <Text style={styles.dateText}>
                    {formatDate(exp.startDate)} —{" "}
                    {exp.current ? "Present" : formatDate(exp.endDate)}
                  </Text>
                </View>
                {exp.location && (
                  <Text style={styles.location}>{exp.location}</Text>
                )}
                {exp.bullets
                  .filter((b) => b.trim())
                  .map((bullet, i) => (
                    <View key={i} style={styles.bullet}>
                      <Text style={styles.bulletDash}>—</Text>
                      <Text style={styles.bulletText}>{bullet}</Text>
                    </View>
                  ))}
              </View>
            ))}
          </View>
        ) : null}

        {/* Education */}
        {education.length > 0 ? (
          <View>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.eduEntry}>
                <View>
                  <Text>
                    <Text style={styles.eduDegree}>
                      {edu.degree || "Degree"}
                      {edu.field ? `, ${edu.field}` : ""}
                    </Text>
                    <Text style={styles.eduInstitution}>
                      {" "}
                      — {edu.institution || "Institution"}
                    </Text>
                  </Text>
                  {edu.gpa && (
                    <Text style={styles.eduGpa}>(GPA: {edu.gpa})</Text>
                  )}
                </View>
                <Text style={styles.dateText}>
                  {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* Skills */}
        {skills.length > 0 ? (
          <View>
            <Text style={styles.sectionTitle}>Skills</Text>
            {skills.map((cat) => (
              <View key={cat.id} style={styles.skillRow}>
                <Text>
                  <Text style={styles.skillCategory}>
                    {cat.category || "Category"}
                  </Text>
                  <Text style={styles.skillDash}> — </Text>
                  <Text style={styles.skillItems}>
                    {cat.items.join(" · ")}
                  </Text>
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* Projects */}
        {projects.length > 0 ? (
          <View>
            <Text style={styles.sectionTitle}>Projects</Text>
            {projects.map((proj) => (
              <View key={proj.id} style={styles.projectEntry}>
                <Text style={styles.projectName}>
                  {proj.name || "Project"}
                </Text>
                {proj.description ? (
                  <Text style={styles.projectDesc}>{proj.description}</Text>
                ) : null}
                {proj.technologies.length > 0 ? (
                  <Text style={styles.projectTech}>
                    {proj.technologies.join(" · ")}
                  </Text>
                ) : null}
              </View>
            ))}
          </View>
        ) : null}
      </Page>
    </Document>
  );
}
