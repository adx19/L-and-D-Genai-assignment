import { createAgent } from "langchain";
import { llm } from "../config/gemini.js";

import {
    totalExpensesTool,
    categoryExpensesTool,
    expenseBreakdownTool,
    budgetStatusTool
} from "../tools/expenseTools.js";

import {
    systemInstruction
} from "../prompts/expensePrompt.js";

export const expenseAgent = createAgent({
    model: llm,

    tools: [
        totalExpensesTool,
        categoryExpensesTool,
        expenseBreakdownTool,
        budgetStatusTool
    ],

    systemPrompt: systemInstruction
});