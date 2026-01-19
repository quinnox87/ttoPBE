import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getClinicalInsight(
  contextType: 'process' | 'disorder' | 'treatment',
  itemName: string,
  userQuery: string
): Promise<string> {
  try {
    const model = 'gemini-3-flash-preview';

    let systemContext = `You are a world-class Clinical Supervisor specializing in Evidence-Based Psychotherapy (PBE) and Transdiagnostic Psychology (Fonseca-Pedrero, 2021). 
    Your tone is professional, academic yet accessible, and clinically precise.
    Keep answers concise (under 200 words) unless asked for a detailed roleplay.
    
    Current Context: The user is analyzing the ${contextType}: "${itemName}".`;

    if (contextType === 'process') {
        systemContext += ` Focus on the functional mechanism of this process and how it maintains psychopathology across different disorders.`;
    } else if (contextType === 'disorder') {
        systemContext += ` Focus on the maintenance factors and evidence-based protocols (Gold Standards) for this disorder.`;
    } else if (contextType === 'treatment') {
        systemContext += ` Focus on the mechanism of change, logic of intervention, and practical application of this treatment.`;
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: userQuery,
      config: {
        systemInstruction: systemContext,
        temperature: 0.7,
      }
    });

    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Clinical Advisor is currently offline. Please try again later.";
  }
}
