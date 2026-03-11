
import { GoogleGenAI, Type } from "@google/genai";

// Guideline: Always use process.env.API_KEY directly and instantiate inside the function or as required.
export const generateBlogContent = async (topic: string) => {
  // Always use the latest API key from environment
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a professional blog post about "${topic}" for a technology and lifestyle company called Yakstech Inventions Limited. 
      Focus on innovation, sustainability, and luxury. Return the output as a JSON object with 'title', 'excerpt', and 'fullBody' fields.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            excerpt: { type: Type.STRING },
            fullBody: { type: Type.STRING },
          },
          required: ["title", "excerpt", "fullBody"]
        }
      }
    });
    
    // Guideline: Use the .text property directly
    const jsonStr = response.text?.trim();
    if (!jsonStr) return null;
    
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
