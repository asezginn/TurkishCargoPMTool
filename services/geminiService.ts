import { GoogleGenAI } from "@google/genai";
import { Project } from "../types";

const apiKey = process.env.API_KEY || '';
// Initialize properly based on guideline
const ai = new GoogleGenAI({ apiKey: apiKey });

export const generateProjectInsight = async (project: Project): Promise<string> => {
  if (!apiKey) return "API Key is missing. Please check your configuration.";

  try {
    const prompt = `
      You are a senior project portfolio manager at Turkish Cargo.
      Analyze the following project status and provide a concise (max 3 sentences) executive summary 
      and 2 bullet points for risk mitigation or recommended next steps.
      
      Project: ${project.title}
      Description: ${project.description}
      Status: ${project.status}
      Budget: $${project.budgetSpent.toLocaleString()} / $${project.budgetTotal.toLocaleString()}
      Latest Update: ${project.updates[0]?.content || 'No updates yet'}
      Next Action: ${project.nextAction}
      
      Format:
      **Executive Summary:** [Summary]
      
      **Recommendations:**
      - [Point 1]
      - [Point 2]
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Could not generate insight.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to retrieve AI insights at this time.";
  }
};

export const suggestUpdateDraft = async (project: Project, inputNotes: string): Promise<string> => {
    if (!apiKey) return "API Key is missing.";

    try {
        const prompt = `
            Draft a professional project status update for "${project.title}" based on these rough notes:
            "${inputNotes}"
            
            Keep it professional, concise, and suitable for a senior management report.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
        });

        return response.text || "Could not generate draft.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Failed to generate draft.";
    }
}
