
import { GoogleGenAI, Type } from "@google/genai";

export async function generateSisterWish(sisterName: string = "Sister") {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing VITE_GEMINI_API_KEY");
  }
  const ai = new GoogleGenAI({ apiKey });
  const model = 'gemini-3-flash-preview';

  const prompt = `Write a heartfelt, beautiful, and slightly funny birthday wish for an elder sister named ${sisterName}. 
  The message should acknowledge her role as a guide, a friend, and an inspiration.
  Return the output as a JSON object.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: { type: Type.STRING, description: "The birthday wish content." },
            author: { type: Type.STRING, description: "A sweet sign-off like 'With love, your favorite sibling'." }
          },
          required: ["message", "author"]
        }
      }
    });

    const responseText = typeof response.text === "function" ? await response.text() : response.text;
    return JSON.parse(responseText);
  } catch (error) {
    console.error("Error generating wish:", error);
    return {
      message: `Happy Birthday to the most amazing elder sister in the world! You've always been my guide and my best friend. May your year be filled with as much joy as you bring into my life.`,
      author: "With endless love"
    };
  }
}
