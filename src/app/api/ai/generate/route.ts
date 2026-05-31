import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key not configured. Add GEMINI_API_KEY to .env.local" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const { type, context } = await request.json();

    let prompt = "";

    switch (type) {
      case "summary":
        prompt = buildSummaryPrompt(context);
        break;
      case "objective":
        prompt = buildObjectivePrompt(context);
        break;
      case "enhance":
        prompt = buildEnhancePrompt(context);
        break;
      default:
        return NextResponse.json(
          { error: "Invalid generation type" },
          { status: 400 }
        );
    }

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    return NextResponse.json({ text: text.trim() });
  } catch (error) {
    console.error("AI Generation Error:", error);

    const errorMessage = error instanceof Error ? error.message : String(error);

    if (errorMessage.includes("API_KEY_INVALID") || errorMessage.includes("API key not valid")) {
      return NextResponse.json(
        { error: "Invalid Gemini API key. Please get a valid key from https://aistudio.google.com/ and update GEMINI_API_KEY in .env.local" },
        { status: 401 }
      );
    }

    if (errorMessage.includes("PERMISSION_DENIED")) {
      return NextResponse.json(
        { error: "API key does not have permission. Please check your Gemini API key permissions." },
        { status: 403 }
      );
    }

    if (errorMessage.includes("RATE_LIMIT") || errorMessage.includes("429") || errorMessage.includes("Too Many Requests") || errorMessage.includes("quota")) {
      return NextResponse.json(
        { error: "API rate limit or quota exceeded. Your free tier quota may be exhausted for today. Please wait or check your plan at https://ai.google.dev/gemini-api/docs/rate-limits" },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate content. Please try again." },
      { status: 500 }
    );
  }
}

function buildSummaryPrompt(context: {
  name?: string;
  experience?: { position: string; company: string; bullets: string[] }[];
  skills?: string[];
  education?: { degree: string; field: string; institution: string }[];
}): string {
  const experienceText = context.experience
    ?.map((e) => `${e.position} at ${e.company}: ${e.bullets.filter(b => b).join(", ")}`)
    .join("; ");

  const skillsText = context.skills?.join(", ");

  const educationText = context.education
    ?.map((e) => `${e.degree} in ${e.field} from ${e.institution}`)
    .join("; ");

  return `You are a professional resume writer. Generate a concise 2-3 sentence professional summary for a resume.

${context.name ? `Name: ${context.name}` : ""}
${experienceText ? `Experience: ${experienceText}` : "No work experience provided - write an objective for a fresher/student."}
${skillsText ? `Skills: ${skillsText}` : ""}
${educationText ? `Education: ${educationText}` : ""}

Rules:
- Write in first person without using "I"
- Use strong action words and quantify achievements where possible
- Keep it professional, confident, and achievement-focused
- Maximum 3 sentences
- Do NOT include any formatting, labels, or quotes — just the summary text`;
}

function buildObjectivePrompt(context: {
  field?: string;
  skills?: string[];
}): string {
  return `You are a professional resume writer. Generate a career objective for a fresh graduate or entry-level candidate.

${context.field ? `Field: ${context.field}` : ""}
${context.skills?.length ? `Skills: ${context.skills.join(", ")}` : ""}

Rules:
- Write in first person without using "I"
- Keep it to 2-3 sentences
- Focus on eagerness to learn and contribute
- Do NOT include any formatting, labels, or quotes — just the objective text`;
}

function buildEnhancePrompt(context: { bulletPoint: string }): string {
  return `You are a professional resume writer. Enhance the following resume bullet point to be more impactful.

Original: "${context.bulletPoint}"

Rules:
- Start with a strong action verb
- Include quantified results or metrics if possible
- Keep it concise (one line)
- Do NOT include any formatting, labels, or quotes — just the enhanced bullet point`;
}
