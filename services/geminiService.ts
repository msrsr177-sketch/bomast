
import { GoogleGenAI } from "@google/genai";

export const getGeminiClient = () => {
  // Fix: Initialize GoogleGenAI with apiKey from process.env.API_KEY as per guidelines
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const fetchSerenityQuote = async () => {
  const ai = getGeminiClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate a short, high-end, poetic 'sky-themed' quote for a dashboard greeting.",
      config: {
        temperature: 0.9,
      }
    });
    // Fix: Correctly access the .text property from GenerateContentResponse
    return response.text;
  } catch (err) {
    return "The stars are quiet tonight.";
  }
};