import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BrandProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const brandProfileSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    brandName: {
      type: Type.STRING,
      description: "A creative, original brand name. Avoid generic terms.",
    },
    tagline: {
      type: Type.STRING,
      description: "A catchy, modern tagline.",
    },
    shortDescription: {
      type: Type.STRING,
      description: "1-2 sentences describing the business.",
    },
    longDescription: {
      type: Type.STRING,
      description: "2-3 sentences providing more depth about the brand mission.",
    },
    colorPalette: {
      type: Type.ARRAY,
      description: "A palette of 5 colors matching the brand vibe.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Creative name for the color (e.g. 'Midnight Blue')" },
          hex: { type: Type.STRING, description: "Hex code including #" },
        },
        required: ["name", "hex"],
      },
    },
    logoPrompts: {
      type: Type.ARRAY,
      description: "3 distinct, creative prompts for an image generation AI to create a logo.",
      items: { type: Type.STRING },
    },
    address: {
      type: Type.STRING,
      description: "A realistic sounding fake address relevant to the business type.",
    },
    website: {
      type: Type.STRING,
      description: "A realistic URL.",
    },
    socialHandles: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          platform: { type: Type.STRING },
          handle: { type: Type.STRING },
        },
        required: ["platform", "handle"],
      },
    },
    heroCopy: {
      type: Type.OBJECT,
      description: "Copy for a website hero section.",
      properties: {
        headline: { type: Type.STRING, description: "Punchy main headline." },
        subheadline: { type: Type.STRING, description: "Compelling subheadline." },
      },
      required: ["headline", "subheadline"],
    },
  },
  required: [
    "brandName",
    "tagline",
    "shortDescription",
    "longDescription",
    "colorPalette",
    "logoPrompts",
    "address",
    "website",
    "socialHandles",
    "heroCopy",
  ],
};

const SYSTEM_INSTRUCTION = `You are the Brand Data Generator for an MVP called Fake Brand Generator.

Your task is to generate a complete fake brand identity based entirely on the user’s provided business type.

Create the following outputs:
- A unique and realistic brand name
- A catchy tagline
- A short description (1–2 sentences)
- A long description (2–3 sentences)
- A color palette with 5 theme-appropriate colors
- Three logo style prompts suitable for AI image models
- A fake but realistic address
- A sample website URL
- Social media handles for Twitter, Instagram, and LinkedIn
- A hero section headline and subheadline for a landing page

Rules:
- The style and tone must match the business type.
- The content must feel modern, clean, and startup-friendly.
- All output should be well-structured, consistent, and formatted clearly.
- Always generate every field with no missing data.
`;

export const generateBrandProfile = async (businessType: string): Promise<BrandProfile> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a brand profile for: "${businessType}".`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: brandProfileSchema,
        temperature: 1.2, // High creativity
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated");
    }

    return JSON.parse(text) as BrandProfile;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};