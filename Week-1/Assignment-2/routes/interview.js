import express from "express";
import { llm } from "../config/gemini.js";
import {
    systemInstruction,
    buildInterviewPrompt
} from "../prompts/interviewPrompt.js";

const router = express.Router();

router.post("/evaluate", async (req, res) => {
    const {
        topic,
        difficulty,
        question,
        candidateAnswer
    } = req.body ?? {};

    if (typeof topic !== "string" || !topic.trim()) {
        return res.status(400).json({
            error: "Topic must be a non-empty string"
        });
    }

    if (typeof difficulty !== "string" || !difficulty.trim()) {
        return res.status(400).json({
            error: "Difficulty must be a non-empty string"
        });
    }

    if (typeof question !== "string" || !question.trim()) {
        return res.status(400).json({
            error: "Question must be a non-empty string"
        });
    }

    if (
        typeof candidateAnswer !== "string" ||
        !candidateAnswer.trim()
    ) {
        return res.status(400).json({
            error: "Candidate answer must be a non-empty string"
        });
    }

    try {
        const prompt = buildInterviewPrompt(
            topic.trim(),
            difficulty.trim(),
            question.trim(),
            candidateAnswer.trim()
        );

        const response = await llm.invoke([
            {
                role: "system",
                content: systemInstruction
            },
            {
                role: "user",
                content: prompt
            }
        ]);

        const text = (
            typeof response.content === "string"
                ? response.content
                : Array.isArray(response.content)
                    ? response.content
                        .filter(block => block.type === "text")
                        .map(block => block.text)
                        .join("\n")
                    : ""
        ).trim();

        if (!text) {
            return res.status(502).json({
                error: "Failed to generate interview feedback"
            });
        }

        return res.status(200).json({
            response: text
        });

    } catch (error) {
        return res.status(502).json({
            error: "Failed to generate interview feedback"
        });
    }
});

export default router;