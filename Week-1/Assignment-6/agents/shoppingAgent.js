import { createAgent } from "langchain";
import { llm } from "../config/gemini.js";

import {
    searchProductTool,
    filterProductsTool,
    checkStockTool
} from "../tools/productTools.js";

import { searchTool } from "../tools/search.js";

import {
    systemInstruction
} from "../prompts/shoppingPrompt.js";

export const shoppingAgent = createAgent({
    model: llm,

    tools: [
        searchProductTool,
        filterProductsTool,
        checkStockTool,
        searchTool
    ],

    systemPrompt: systemInstruction
});