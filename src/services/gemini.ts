import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateAvatar(
  base64Image: string,
  style: string,
  mimeType: string = "image/jpeg"
): Promise<string> {
  try {
    const prompt = `Generate a social media avatar based on this face. 
    Style: ${style}. 
    Maintain the facial features and expression to keep it recognizable, but adapt it to the chosen artistic style. 
    Ensure the background is clean and suitable for a profile picture.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    // Iterate through parts to find the image
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image generated in the response.");
  } catch (error) {
    console.error("Error generating avatar:", error);
    throw error;
  }
}
