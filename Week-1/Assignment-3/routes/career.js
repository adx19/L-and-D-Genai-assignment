import express from "express";
import { careerAgent } from "../agents/careerAgent.js";
import { buildCareerPrompt } from "../prompts/careerPrompt.js";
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

router.post("/analyze", async (req, res) => {
    const {
        targetRole,
        currentSkills,
        experienceLevel,
        location
    } = req.body ?? {};

    if (
        typeof targetRole !== "string" ||
        !targetRole.trim()
    ) {
        return res.status(400).json({
            error: "Target role must be a non-empty string"
        });
    }

    if (
        !Array.isArray(currentSkills) ||
        !currentSkills.every(skill => typeof skill === "string")
    ) {
        return res.status(400).json({
            error: "Current skills must be an array of strings"
        });
    }

    if (
        typeof experienceLevel !== "string" ||
        !experienceLevel.trim()
    ) {
        return res.status(400).json({
            error: "Experience level must be a non-empty string"
        });
    }

    if (
        typeof location !== "string" ||
        !location.trim()
    ) {
        return res.status(400).json({
            error: "Location must be a non-empty string"
        });
    }

    try {
        const prompt = buildCareerPrompt(
            targetRole.trim(),
            currentSkills.map(skill => skill.trim()),
            experienceLevel.trim(),
            location.trim()
        );

        const result = await careerAgent.invoke({
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        });

        const messages = result.messages;

        console.dir(messages, { depth: null });

        const searchMessages = messages.filter(
            message =>
                message.type === "tool" &&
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

        if (retrievedUrls.size === 0) {
            return res.status(502).json({
                error: "Unable to retrieve sufficient search evidence"
            });
        }

        const finalMessage = messages[messages.length - 1];

        const text = extractText(finalMessage?.content);

        if (!text) {
            return res.status(502).json({
                error: "Failed to generate career analysis"
            });
        }

        const responseUrls = (
            text.match(/https?:\/\/[^\s<>"\])]+/g) || []
        ).map(url => url.replace(/[.,;]+$/, ""));

        if (
            responseUrls.length === 0 ||
            responseUrls.some(url => !retrievedUrls.has(url))
        ) {
            return res.status(502).json({
                error: "Career analysis contains missing or unverified sources"
            });
        }

        return res.status(200).json({
            response: text
        });

    } catch (error) {
        return res.status(502).json({
            error: "Failed to research and generate career analysis"
        });
    }
});

export default router;