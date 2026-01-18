import { GoogleGenAI, Type } from "@google/genai";
import { ToastConfig, ExcuseConfig, ToastResponse, LocationData, UserProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// 1. Toast Generator
export const generateToastScript = async (config: ToastConfig, profile?: UserProfile): Promise<ToastResponse> => {
  try {
    const userContext = profile 
      ? `User Persona: Gender ${profile.gender}, Job ${profile.job}, Speaking Style ${profile.languageStyle}.` 
      : '';

    const prompt = `
      You are a master of Chinese dining culture.
      Generate 3 distinct toast speeches (祝酒词) in SIMPLIFIED CHINESE.
      
      Context:
      - Scenario: ${config.scenario}
      - Target Audience: ${config.target}
      - Tone: ${config.tone}
      ${userContext}

      Output strict JSON format with exactly these 3 keys:
      1. "short": "Words in the wine" style. Extremely concise, punchy, < 50 characters.
      2. "medium": "Just a few words" style. Standard social etiquette, balanced, 50-100 characters.
      3. "long": "Drunken inspiration" style. Emotional, storytelling, elaborate, 200-300 characters.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            short: { type: Type.STRING },
            medium: { type: Type.STRING },
            long: { type: Type.STRING },
          },
          required: ["short", "medium", "long"]
        }
      }
    });

    const jsonStr = response.text || "{}";
    return JSON.parse(jsonStr) as ToastResponse;

  } catch (error) {
    console.error("Gemini API Error (Toast):", error);
    return {
      short: "感谢关照，都在酒里了！",
      medium: "今天非常高兴能和大家聚在一起，这杯酒我干了，您随意，祝您身体健康，万事如意！",
      long: "回想这一路走来，其实感慨良多。今天借着这杯酒，不仅是表达感谢，更是想说......（网络繁忙，请重试）"
    };
  }
};

// 2. Excuse Generator
export const generateExcuseScript = async (config: ExcuseConfig): Promise<string> => {
  try {
    const prompt = `
      Create 3 witty, polite, but firm excuses to refuse a drink (挡酒话术) in China.
      Context: Opponent: ${config.opponent}, Strategy: ${config.reason}
      
      IMPORTANT: Output MUST be in SIMPLIFIED CHINESE.
      Format: Plain text, numbered 1, 2, 3. High EQ.
    `;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "生成失败，请稍后重试。";
  } catch (error) {
    return "网络繁忙。备用：真的不能喝，刚才吃了头孢。";
  }
};

// 3. Generate More Tactics (Strictly Chinese)
export const generateMoreTactics = async (): Promise<any[]> => {
  try {
    const prompt = `
      Generate 5 distinct, funny, or clever "Chinese Dinner Table Survival Tactics" (short snippets).
      
      CRITICAL REQUIREMENT: ALL CONTENT MUST BE IN SIMPLIFIED CHINESE (简体中文).
      
      Return JSON array. Each object has: 
      - "scenario" (String, Chinese)
      - "tone" (String, Chinese)
      - "content" (String, Chinese, max 60 chars)
      - "tags" (Array of strings, Chinese).
    `;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    scenario: { type: Type.STRING },
                    tone: { type: Type.STRING },
                    content: { type: Type.STRING },
                    tags: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
            }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error(e);
    return [];
  }
}

// 4. Driver Location Simulator
export const getDriverContext = async (lat: number, lng: number): Promise<LocationData> => {
  try {
    const prompt = `
      I am at coordinates ${lat}, ${lng}. 
      1. Use Google Maps to find the specific street address in Chinese.
      2. Simulate a realistic "Driver Queue" scenario.
      
      Return JSON:
      {
        "address": "Address in Chinese",
        "queueNumber": "Random integer between 50 and 200",
        "waitTime": "Random integer between 30 and 90 (minutes)"
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
            retrievalConfig: {
                latLng: {
                    latitude: lat,
                    longitude: lng
                }
            }
        },
        responseMimeType: "application/json"
      }
    });

    const data = JSON.parse(response.text || "{}");
    return {
        address: data.address || "未知地点 (信号弱)",
        queueNumber: data.queueNumber || 158,
        waitTime: data.waitTime || 45
    };

  } catch (error) {
    return {
      address: "当前位置 (GPS信号弱)",
      queueNumber: 158,
      waitTime: 50
    };
  }
};

// 5. Get Realistic Hospital Name based on City
export const getHospitalName = async (city: string): Promise<string> => {
  if (!city) return "市中心医院";
  try {
    const prompt = `
      Give me the name of ONE famous, real tertiary (三甲) hospital located in or near ${city}, China.
      Return ONLY the hospital name in Simplified Chinese. Do not add any explanation or punctuation.
      Example: if city is Shanghai, return 复旦大学附属华山医院.
    `;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    const text = response.text?.trim() || "市中心医院";
    // Remove potential trailing periods or quotes
    return text.replace(/['"。.]/g, '');
  } catch (e) {
    return `${city}第一人民医院`;
  }
};