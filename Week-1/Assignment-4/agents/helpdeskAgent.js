import { createAgent } from "langchain";
import { llm } from "../config/gemini.js";
import { universityTool } from "../tools/universityTool.js";
import { systemInstruction } from "../prompts/helpdeskPrompt.js";

export const helpdeskAgent = createAgent({
    model: llm,
    tools: [universityTool],
    systemPrompt: systemInstruction
});