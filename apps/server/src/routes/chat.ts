import type { Response } from "express";
import z from "zod";
import { runForexAgent } from "../agent.js";

/**
 * Schema for chat request validation
 */
const chatRequestSchema = z.object({
  message: z.string().min(1),
});

/**
 * GET /api/chat endpoint handler
 */
export const handleGetChat = async (req: any, res: Response) => {
  const message = req.query.message as string;

  if (!message) {
    return res.status(400).json({ error: "Missing message query parameter" });
  }

  try {
    const reply = await runForexAgent(message);
    res.json({ reply });
  } catch (error) {
    console.error("Error in GET /api/chat:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * POST /api/chat endpoint handler
 */
export const handlePostChat = async (req: any, res: Response) => {
  const validation = chatRequestSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      error: "Invalid request body",
      details: validation.error.issues,
    });
  }

  const { message } = validation.data;

  try {
    const reply = await runForexAgent(message);
    res.json({ reply });
  } catch (error) {
    console.error("Error in POST /api/chat:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
