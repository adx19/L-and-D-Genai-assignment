import "dotenv/config";
import { ChatGoogle } from "@langchain/google";

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL;

if (!apiKey?.trim()) {
    throw new Error("Missing GEMINI_API_KEY in .env");
}

if (!model?.trim()) {
    throw new Error("Missing GEMINI_MODEL in .env");
}

export const llm = new ChatGoogle({
    model,
    apiKey,
    temperature: 0.2
});