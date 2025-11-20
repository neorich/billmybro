import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateLegalese = async (simpleText: string): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key missing");
    return `Unlawful appropriation of assets roughly translated to: ${simpleText}`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Transform the following petty complaint into overly complex, intimidating, professional corporate or legal jargon. Make it sound like a serious line item on an expensive invoice. Keep it under 20 words. 
      
      Complaint: "${simpleText}"`,
      config: {
        temperature: 0.8,
      }
    });

    return response.text?.trim() || simpleText;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return simpleText; // Fallback
  }
};
