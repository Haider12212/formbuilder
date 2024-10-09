import { GoogleGenerativeAI } from "@google/generative-ai";
  
  const apiKey = "AIzaSyDEPalEuPJEGmmoeAI061IB-xI-WbbIozY";
  const genAI = new GoogleGenerativeAI(apiKey);
  
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });
  
  const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 8192,
    responseMimeType: "application/json",
  };
  
  export const AiModel = model.startChat({
    generationConfig,
    history: [],
    });