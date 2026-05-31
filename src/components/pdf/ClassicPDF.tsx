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
    padding: 30,
    fontFamily: "Times-Roman",
    fontSize: 10,
    lineHeight: 1.5,
    color: "#1a1a1a",
  },
  header: {
    textAlign: "center",
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: "#1a1a1a",
    marginBottom: 10,
  },
  name: {
    fontSize: 22,
    fontFamily: "Times-Bold",
    letterSpacing: 1,
    marginBottom: 4,
  },
  contactRow: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 12,
    fontSize: 9,
    color: "#555",
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: "Times-Bold",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ccc",
    paddingBottom: 2,
    marginBottom: 6,
    marginTop: 8,
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 1,
  },
  bold: {
    fontFamily: "Times-Bold",
  },
  italic: {
    fontFamily: "Times-Italic",
    color: "#555",
  },
  bullet: {
    flexDirection: "row",
    marginLeft: 15,
    marginBottom: 1,
  },
  bulletDot: {
    width: 10,
    fontSize: 10,
  },
  bulletText: {
    flex: 1,
    color: "#333",
  },
  skillRow: {
    flexDirection: "row",
    marginBottom: 2,
  },
  dateText: {
    fontSize: 9,
    color: "#666",
  },
  projectTech: {
    fontSize: 8,
    color: "#666",
    fontFamily: "Times-Italic",
    marginTop: 1,
  },
  summary: {
    color: "#333",
    marginBottom: 4,
  },
});

export default function ClassicPDF({ resume }: { resume: ResumeData }) {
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
            {personalInfo.phone && <Text>{personalInfo.phone}</Text>}
            {personalInfo.location && <Text>{personalInfo.location}</Text>}
          </View>
          <View style={[styles.contactRow, { marginTop: 2 }]}>
            {personalInfo.linkedin && <Text>{personalInfo.linkedin}</Text>}
            {personalInfo.github && <Text>{personalInfo.github}</Text>}
            {personalInfo.portfolio && <Text>{personalInfo.portfolio}</Text>}
          </View>
        </View>

        {/* Summary */}
        {summary ? (
          <View>
            <Text style={styles.sectionTitle}>Professional Summary</Text>
            <Text style={styles.summary}>{summary}</Text>
          </View>
        ) : null}

        {/* Experience */}
        {experience.length > 0 ? (
          <View>
            <Text style={styles.sectionTitle}>Work Experience</Text>
            {experience.map((exp) => (
              <View key={exp.id} style={{ marginBottom: 6 }}>
                <View style={styles.entryRow}>
                  <View>
                    <Text style={styles.bold}>{exp.position || "Position"}</Text>
                    <Text style={styles.italic}>
                      {exp.company}
                      {exp.location ? `, ${exp.location}` : ""}
                    </Text>
                  </View>
                  <Text style={styles.dateText}>
                    {formatDate(exp.startDate)} —{" "}
                    {exp.current ? "Present" : formatDate(exp.endDate)}
                  </Text>
                </View>
                {exp.bullets.filter((b) => b.trim()).map((bullet, i) => (
                  <View key={i} style={styles.bullet}>
                    <Text style={styles.bulletDot}>•</Text>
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
              <View key={edu.id} style={[styles.entryRow, { marginBottom: 4 }]}>
                <View>
                  <Text style={styles.bold}>
                    {edu.institution || "Institution"}
                  </Text>
                  <Text>
                    {edu.degree}
                    {edu.field ? ` in ${edu.field}` : ""}
                    {edu.gpa ? ` • GPA: ${edu.gpa}` : ""}
                  </Text>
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
                <Text style={styles.bold}>
                  {cat.category || "Category"}:{" "}
                </Text>
                <Text style={{ flex: 1 }}>{cat.items.join(", ")}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* Projects */}
        {projects.length > 0 ? (
          <View>
            <Text style={styles.sectionTitle}>Projects</Text>
            {projects.map((proj) => (
              <View key={proj.id} style={{ marginBottom: 4 }}>
                <Text style={styles.bold}>{proj.name || "Project"}</Text>
                {proj.description ? (
                  <Text style={{ color: "#333" }}>{proj.description}</Text>
                ) : null}
                {proj.technologies.length > 0 ? (
                  <Text style={styles.projectTech}>
                    Technologies: {proj.technologies.join(", ")}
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
