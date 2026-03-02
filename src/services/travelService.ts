import { GoogleGenAI, Type } from "@google/genai";
import { TravelAlert } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getTravelAlert = async (countryName: string): Promise<TravelAlert | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Find the current travel warning level for ${countryName} from the Taiwan Ministry of Foreign Affairs (MOFA) Bureau of Consular Affairs (BOCA). 
      Return the level (gray, yellow, orange, or red), a brief title, a short description of the current situation, and the source URL.
      All text (title and description) MUST be in Traditional Chinese (繁體中文).
      MOFA levels:
      - Gray (灰色): Reminder (提醒)
      - Yellow (黃色): Caution (警示)
      - Orange (橙色): Avoid non-essential travel (避免非必要旅行)
      - Red (紅色): Do not travel (不宜前往)`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            level: { type: Type.STRING, enum: ["gray", "yellow", "orange", "red"] },
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            sourceUrl: { type: Type.STRING },
            lastUpdated: { type: Type.STRING }
          },
          required: ["level", "title", "description", "sourceUrl"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return data as TravelAlert;
  } catch (err) {
    console.error("Failed to get travel alert:", err);
    return null;
  }
};
