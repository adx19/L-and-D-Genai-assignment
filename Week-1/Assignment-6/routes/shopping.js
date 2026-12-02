import express from "express";
import { shoppingAgent } from "../agents/shoppingAgent.js";
import { searchTool } from "../tools/search.js";

const router = express.Router();

function extractText(content) {
    if (typeof content === "string") {
        return content.trim();
    }

    if (Array.isArray(content)) {
        return content
            .filter(block => block.type === "text")
            .map(block => block.text)
            .join("\n")
            .trim();
    }

    return "";
}

router.post("/chat", async (req, res) => {
    const { prompt } = req.body ?? {};

    if (typeof prompt !== "string" || !prompt.trim()) {
        return res.status(400).json({
            error: "Prompt must be a non-empty string"
        });
    }

    try {
        const result = await shoppingAgent.invoke({
            messages: [
                {
                    role: "user",
                    content: prompt.trim()
                }
            ]
        });

        const messages = result.messages;

        console.dir(messages, { depth: null });

        const toolMessages = messages.filter(
            message => message.type === "tool"
        );

        for (const message of toolMessages) {
            console.log(
                `Tool result received: ${message.name}`
            );
        }

        const finalMessage = messages[messages.length - 1];

        const text = extractText(finalMessage?.content);

        if (!text) {
            return res.status(502).json({
                error: "Failed to generate shopping response"
            });
        }

        const searchMessages = toolMessages.filter(
            message =>
                message.name === searchTool.name &&
                message.status !== "error"
        );

        const retrievedUrls = new Set();

        for (const message of searchMessages) {
            try {
                const data = JSON.parse(
                    extractText(message.content)
                );

                if (Array.isArray(data.results)) {
                    for (const item of data.results) {
                        if (typeof item.url === "string") {
                            retrievedUrls.add(item.url);
                        }
                    }
                }
            } catch {
                continue;
            }
        }

        const responseUrls = (
            text.match(/https?:\/\/[^\s<>"\])]+/g) || []
        ).map(url => url.replace(/[.,;]+$/, ""));

        if (
            responseUrls.some(
                url => !retrievedUrls.has(url)
            )
        ) {
            return res.status(502).json({
                error: "Shopping response contains unverified source links"
            });
        }

        if (
            retrievedUrls.size > 0 &&
            responseUrls.length === 0
        ) {
            return res.status(502).json({
                error: "External comparison is missing source links"
            });
        }

        return res.status(200).json({
            response: text
        });

    } catch (error) {
        return res.status(502).json({
            error: "Failed to retrieve shopping information"
        });
    }
});

export default router;