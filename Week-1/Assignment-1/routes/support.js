import express from "express";
import { ai, model } from "../config/gemini.js";
import {
  systemInstruction,
  buildSupportPrompt,
} from "../prompts/supportPrompt.js";

const router = express.Router();

const allowedTones = ["professional", "friendly", "apologetic"];

router.post("/reply", async (req, res) => {
  const { customerName, complaint, tone } = req.body ?? {};

  if (typeof customerName !== "string" || !customerName.trim()) {
    return res.status(400).json({
      error: "Customer name must be a non-empty string",
    });
  }

  if (typeof complaint !== "string" || !complaint.trim()) {
    return res.status(400).json({
      error: "Complaint must be non-empty string",
    });
  }

  if (typeof tone !== "string" || !allowedTones.includes(tone)) {
    return res.status(400).json({
      error: "Tone must be professional, friendly or apologetic",
    });
  }
  try {
    const prompt = buildSupportPrompt(
      customerName.trim(),
      complaint.trim(),
      tone,
    );

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    const text = response.text?.trim();

    if (!text) {
      return res.status(502).json({
        error: "Failed to generate support reply",
      });
    }

    return res.status(200).json({
      response: text,
    });
  } catch (error) {
    return res.status(502).json({
      error: "Failed to generate support reply",
    });
  }
});

export default router;
