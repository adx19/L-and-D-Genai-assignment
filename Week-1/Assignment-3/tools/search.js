import "dotenv/config";
import { TavilySearch } from "@langchain/tavily";

if (!process.env.TAVILY_API_KEY?.trim()) {
    throw new Error("Missing TAVILY_API_KEY in .env");
}

export const searchTool = new TavilySearch({
    maxResults: 5,
    topic: "general",
    searchDepth: "advanced"
});