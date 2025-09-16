
import { GoogleGenAI, Type } from "@google/genai";
import { StyleGuide } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const styleGuideSchema = {
  type: Type.OBJECT,
  properties: {
    colors: {
      type: Type.OBJECT,
      properties: {
        primary: { type: Type.STRING, description: "Primary brand color hex code (e.g., #FFFFFF)." },
        secondary: { type: Type.STRING, description: "Secondary brand color hex code." },
        background: { type: Type.STRING, description: "Main background color hex code." },
        text: { type: Type.STRING, description: "Main text color hex code." },
        accent: { type: Type.STRING, description: "Accent color for buttons, links, etc. hex code." },
      },
      required: ["primary", "secondary", "background", "text", "accent"],
    },
    fonts: {
      type: Type.OBJECT,
      properties: {
        heading: { type: Type.STRING, description: "Font family for headings (e.g., 'Playfair Display')." },
        body: { type: Type.STRING, description: "Font family for body text (e.g., 'Montserrat')." },
      },
      required: ["heading", "body"],
    },
    design: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
      description: "A list of 3-5 keywords or short phrases describing the overall design aesthetic (e.g., 'Minimalist', 'Generous whitespace', 'Large hero images')."
    },
  },
  required: ["colors", "fonts", "design"],
};

const parseAndValidateResponse = (text: string): StyleGuide => {
  try {
    const json = JSON.parse(text);
    // Basic validation
    if (!json.colors || !json.fonts || !json.design) {
      throw new Error("Invalid style guide format from API.");
    }
    return json as StyleGuide;
  } catch (error) {
    console.error("Failed to parse Gemini response:", text);
    throw new Error("Could not understand the format of the style guide from the API.");
  }
};

export const analyzeWebsiteStyle = async (url: string): Promise<StyleGuide> => {
  const prompt = `Analyze the visual design of the website at ${url}. Extract its style guide including colors, fonts, and overall design aesthetic. Provide the output in a JSON format that strictly adheres to the provided schema.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: styleGuideSchema,
      },
    });

    return parseAndValidateResponse(response.text);
  } catch (error) {
    console.error("Gemini API error during website analysis:", error);
    throw new Error("Failed to analyze the website. Please check the URL and try again.");
  }
};


export const suggestStyleForCategory = async (category: string): Promise<StyleGuide> => {
  const prompt = `Suggest a modern, visually appealing style guide for a premium e-commerce website selling '${category}'. The style should feel luxurious and trustworthy. Provide the output in a JSON format that strictly adheres to the provided schema.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: styleGuideSchema,
      },
    });

    return parseAndValidateResponse(response.text);
  } catch (error) {
    console.error("Gemini API error during style suggestion:", error);
    throw new Error("Failed to suggest a style. Please try again.");
  }
};
