import { createAgent } from "langchain";
import { llm } from "../config/gemini.js";
import { searchTool } from "../tools/search.js";
import { systemInstruction } from "../prompts/careerPrompt.js";

export const careerAgent = createAgent({
    model: llm,
    tools: [searchTool],
    systemPrompt: systemInstruction
});