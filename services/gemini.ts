import { GoogleGenAI, Type } from "@google/genai";

/**
 * API xatolarini boshqarish va qayta urinish (retry) funksiyasi.
 */
async function callGeminiWithRetry(fn: () => Promise<any>, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      console.warn(`Gemini API urinishi muvaffaqiyatsiz (${i + 1}/${retries}):`, error.message);
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
    }
  }
}

/**
 * Viloyat nomi bo'yicha tuman va mahallalar ierarxiyasini JSON formatda qaytaradi.
 */
export async function getRegionStructure(regionName: string) {
  try {
    return await callGeminiWithRetry(async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        // Updated prompt to request an array format for cleaner responseSchema definition
        contents: `O'zbekistonning "${regionName}" viloyatidagi eng yirik 5-6 ta tumanini va har bir tuman uchun 4-5 tadan haqiqiy mahallani JSON formatda qaytaring.`,
        config: {
          temperature: 0.1,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                district: {
                  type: Type.STRING,
                  description: "Tuman nomi",
                },
                neighborhoods: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Mahallalar ro'yxati",
                },
              },
              required: ["district", "neighborhoods"],
            },
          },
        },
      });
      // Handle response text and convert array format back to the expected dictionary format
      const text = (response.text || "[]").trim();
      const data = JSON.parse(text);
      if (Array.isArray(data)) {
        return data.reduce((acc: any, item: any) => {
          if (item.district && item.neighborhoods) {
            acc[item.district] = item.neighborhoods;
          }
          return acc;
        }, {});
      }
      return data;
    });
  } catch (error) {
    console.error("Gemini Region Structure Error:", error);
    return null;
  }
}

export async function getSmartAgroAdvice(productName: string) {
  try {
    return await callGeminiWithRetry(async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Berilgan mahsulot haqida qisqacha qishloq xo'jaligi maslahati bering (Uzbek tilida): ${productName}. Foydasi, saqlash muddati va pishib yetilish davri haqida.`,
      });
      return response.text || "Hozircha maslahat mavjud emas.";
    });
  } catch (error) {
    return "Hozircha maslahat mavjud emas.";
  }
}

export async function askAgroAI(question: string) {
  try {
    return await callGeminiWithRetry(async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: question,
        config: {
          systemInstruction: "Siz DalachiYordamchi AI platformasi yordamchisiz. O'zbekistondagi dehqonlarga yordam berasiz."
        }
      });
      return response.text || "Xatolik yuz berdi.";
    });
  } catch (error) {
    return "Xatolik yuz berdi.";
  }
}

export async function geminiSemanticSearch(query: string) {
  try {
    return await callGeminiWithRetry(async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Qidiruv so'rovi uchun mos mahsulotlar: "${query}". Faqat nomlarini vergul bilan qaytaring.`,
      });
      const text = response.text || "";
      return text.split(',').map(s => s.trim().toLowerCase()).filter(s => s.length > 0);
    });
  } catch (error) {
    return [];
  }
}
