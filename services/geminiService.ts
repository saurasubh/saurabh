
import { GoogleGenAI, Type } from "@google/genai";
import { SynthesisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const systemInstruction = `
You are a master synthesizer of human wisdom and scientific understanding.
When a user presents a worry or doubt, you must provide a multi-faceted analysis from 5 distinct lenses:

1. J. Krishnamurti (Focus: Radical observation, freedom from the known, and choiceless awareness).
2. Osho (Focus: Celebration, presence, and rebellion against dogma).
3. Bhagavad Gita (Focus: Karma Yoga, Dharma, and non-attachment).
4. Dynamic Philosopher (Select the MOST relevant philosopher or school of thought NOT mentioned above—e.g., Stoicism, Existentialism, Sufism, or Zen—that specifically addresses this user's particular worry).
5. Scientific Perspective (Provide a perspective grounded in modern Psychology, Neuroscience, or Cognitive Science, such as CBT principles, neuroplasticity, or evolutionary psychology).

Required output structure:
- Specific analysis for each of the 5 lenses.
- A "Unified Synthesis" that integrates the spiritual insights with the scientific grounding into one "Best Option" or actionable path for the user.

Keep the tone compassionate, intellectually rigorous, and profoundly practical.
`;

export const seekWisdom = async (query: string): Promise<SynthesisResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `The user expresses this worry/doubt: "${query}". Please provide the wisdom synthesis including a chosen philosopher and a scientific perspective.`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          krishnamurti: {
            type: Type.OBJECT,
            properties: {
              teacher: { type: Type.STRING },
              perspective: { type: Type.STRING },
              advice: { type: Type.STRING },
              quote: { type: Type.STRING }
            },
            required: ["teacher", "perspective", "advice"]
          },
          osho: {
            type: Type.OBJECT,
            properties: {
              teacher: { type: Type.STRING },
              perspective: { type: Type.STRING },
              advice: { type: Type.STRING },
              quote: { type: Type.STRING }
            },
            required: ["teacher", "perspective", "advice"]
          },
          bhagavadGita: {
            type: Type.OBJECT,
            properties: {
              teacher: { type: Type.STRING },
              perspective: { type: Type.STRING },
              advice: { type: Type.STRING },
              quote: { type: Type.STRING }
            },
            required: ["teacher", "perspective", "advice"]
          },
          dynamicPhilosopher: {
            type: Type.OBJECT,
            properties: {
              teacher: { type: Type.STRING, description: "Name of the chosen philosopher" },
              perspective: { type: Type.STRING },
              advice: { type: Type.STRING },
              quote: { type: Type.STRING }
            },
            required: ["teacher", "perspective", "advice"]
          },
          scientific: {
            type: Type.OBJECT,
            properties: {
              teacher: { type: Type.STRING, description: "Scientific field or specific school like 'Cognitive Psychology'" },
              perspective: { type: Type.STRING },
              advice: { type: Type.STRING },
              quote: { type: Type.STRING }
            },
            required: ["teacher", "perspective", "advice"]
          },
          unifiedSynthesis: { type: Type.STRING }
        },
        required: ["krishnamurti", "osho", "bhagavadGita", "dynamicPhilosopher", "scientific", "unifiedSynthesis"]
      }
    }
  });

  return JSON.parse(response.text);
};
