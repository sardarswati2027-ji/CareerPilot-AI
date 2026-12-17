import { GoogleGenerativeAI } from "@google/generative-ai";

export async function analyzeResume({ resumeText, jobDescription, targetRole }) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing. Add it to server/.env.");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-3.8-flash" });

  const prompt = `
You are a practical career coach. Analyze the resume text below.
Target role: ${targetRole || "Infer the most relevant role"}
Job description: ${jobDescription || "Not provided"}
Resume text:
${resumeText.slice(0, 18000)}

Return ONLY valid JSON (no markdown fences) with this exact structure:
{
 "summary": "2-3 sentence summary",
 "score": 0,
 "strengths": ["..."],
 "improvements": ["..."],
 "matchedSkills": ["..."],
 "missingSkills": ["..."],
 "interviewQuestions": [{"question":"...","why":"...","sampleAnswerPoints":["..."]}],
 "actionPlan": ["..."]
}
Score must be an integer from 0 to 100. Be constructive. Do not invent qualifications or claim certainty. If no job description is supplied, explain that skill matching is general.
`;
  const response = await model.generateContent(prompt);
  const raw = response.response.text().trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try {
    const parsed = JSON.parse(raw);
    parsed.score = Math.max(0, Math.min(100, Number(parsed.score) || 0));
    return parsed;
  } catch {
    throw new Error("The AI returned an unreadable response. Please try again.");
  }
}