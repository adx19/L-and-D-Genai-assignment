import express from "express";
import { helpdeskAgent } from "../agents/helpdeskAgent.js";
import { universityTool } from "../tools/universityTool.js";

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
        const result = await helpdeskAgent.invoke({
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
            message =>
                message.type === "tool" &&
                message.name === universityTool.name &&
                message.status !== "error"
        );

        if (toolMessages.length === 0) {
            return res.status(502).json({
                error: "Unable to retrieve university information"
            });
        }

        const finalMessage = messages[messages.length - 1];

        const text = extractText(finalMessage?.content);

        if (!text) {
            return res.status(502).json({
                error: "Failed to generate helpdesk response"
            });
        }

        return res.status(200).json({
            response: text
        });

    } catch (error) {
        return res.status(502).json({
            error: "Failed to retrieve university information"
        });
    }
});

export default router;