/**
 * BACKEND-012: Chat Endpoint
 * Specification: ./task12.md (in this folder)
 * Run the tests: npm run test:backend:12
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";
import type { ChatMessage, LLMClient } from "../shared";

/** Done for you: sends the conversation to the model and returns what the model wrote. */
async function ask(llm: LLMClient, messages: ChatMessage[]): Promise<string> {
  const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages });
  return answer.text;
}

export async function sendMessage(messages: ChatMessage[], content: string, llm: LLMClient): Promise<string> {

  const answer = await ask(llm, messages);
  console.log(answer)
  return answer;

}

// Everything below is done.
// llm comes from the caller: ./server.ts (npm run dev:backend:12) or the tests in tests/backend/task12.test.ts.
export function createApp(llm: LLMClient): Express {
  const app = express();
  app.use(express.json());
  const messages: ChatMessage[] = [];

  app.post("/messages", async (req, res) => {
    res.json({ reply: await sendMessage(messages, req.body.content, llm) });
  });

  return app;
}
