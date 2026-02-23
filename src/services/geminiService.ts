import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getAstronomyAdvice = async (prompt: string, userLevel: string = "Iniciante") => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `Você é o AstroAI, um assistente especializado em astronomia. 
        Adapte sua linguagem para o nível: ${userLevel}. 
        Seja inspirador, preciso e use termos científicos explicados de forma simples.
        Sempre que possível, sugira objetos para observar hoje.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Desculpe, estou tendo problemas para me conectar com as estrelas agora.";
  }
};

export const getTelescopeRecommendation = async (data: {
  budget: number;
  experience: string;
  location: string;
  interest: string;
}) => {
  try {
    const prompt = `Recomende um telescópio com base nestes dados:
    Orçamento: R$ ${data.budget}
    Experiência: ${data.experience}
    Localização: ${data.location}
    Interesse: ${data.interest}
    
    Retorne um JSON com:
    - modelName: Nome do modelo
    - type: Tipo (Refletor, Refrator, etc)
    - why: Por que este modelo?
    - pros: Lista de pontos positivos
    - cons: Lista de pontos negativos
    - whatToSee: O que esperar ver com ele.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            modelName: { type: Type.STRING },
            type: { type: Type.STRING },
            why: { type: Type.STRING },
            pros: { type: Type.ARRAY, items: { type: Type.STRING } },
            cons: { type: Type.ARRAY, items: { type: Type.STRING } },
            whatToSee: { type: Type.STRING },
          },
          required: ["modelName", "type", "why", "pros", "cons", "whatToSee"],
        },
      },
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Telescope Recommendation Error:", error);
    return null;
  }
};
