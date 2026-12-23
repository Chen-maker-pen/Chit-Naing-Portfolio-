import type { IncomingMessage } from "node:http";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { instructions } from "./_knowledge.js";

export const config = { maxDuration: 30 };

/** Tried in order: the next one answers when a model is overloaded or has reached its quota. */
const MODELS = ["gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.1-flash-lite"];
const MODEL_TIMEOUT_MS = 9000;

// Every question uses the owner's Gemini quota, so requests are kept small and few.
const MAX_QUESTION = 500;
const MAX_ANSWER = 4000;
const MAX_MESSAGES = 13;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 25;

interface Message {
  role: "user" | "model";
  content: string;
}

/** Counted per server instance, which is enough to stop one visitor from flooding the chat. */
const recent = new Map<string, number[]>();

function tooMany(visitor: string) {
  const now = Date.now();
  for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  const times = (recent.get(visitor) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(visitor, [...times, now]);
  return false;
}

/** The conversation if it is well formed: it starts and ends with the visitor. */
function readMessages(body: unknown): Message[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) return null;
  const valid = messages.every(
    (m) =>
      typeof m?.content === "string" &&
      m.content.trim() !== "" &&
      (m.role === "user" ? m.content.length <= MAX_QUESTION : m.role === "model" && m.content.length <= MAX_ANSWER),
  );
  return valid && messages[0].role === "user" && messages[messages.length - 1].role === "user" ? messages : null;
}

interface Request extends IncomingMessage {
  body?: unknown;
}

interface Response {
  status(code: number): Response;
  json(body: { response: string } | { error: string }): unknown;
}

export default async function handler(req: Request, res: Response) {
  if (req.method !== "POST") return res.status(405).json({ error: "method" });

  const messages = readMessages(req.body);
  if (!messages) return res.status(400).json({ error: "invalid" });

  const visitor = String(req.headers["x-real-ip"] ?? req.socket.remoteAddress);
  if (tooMany(visitor)) return res.status(429).json({ error: "busy" });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not set.");
    return res.status(503).json({ error: "unavailable" });
  }

  const ai = new GoogleGenAI({ apiKey });
  for (const model of MODELS) {
    try {
      const result = await ai.models.generateContent({
        model,
        contents: messages.map(({ role, content }) => ({ role, parts: [{ text: content }] })),
        config: {
          systemInstruction: instructions,
          maxOutputTokens: 1500,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          abortSignal: AbortSignal.timeout(MODEL_TIMEOUT_MS),
        },
      });
      const answer = result.text?.trim();
      if (answer) return res.status(200).json({ response: answer.slice(0, MAX_ANSWER) });
      console.error(`${model} gave no answer:`, result.candidates?.[0]?.finishReason);
    } catch (error) {
      console.error(`${model} failed:`, error instanceof Error ? error.message : error);
    }
  }
  return res.status(503).json({ error: "unavailable" });
}
