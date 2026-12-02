import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL;

if (!apiKey?.trim()) {
  throw new Error("Missing GEMINI_API_KEY in .env");
}

if (!model?.trim()) {
  throw new Error("Missing GEMINI_MODEL in .env");
}

const ai = new GoogleGenAI({
  apikey: apiKey,
});

export { ai, model };
