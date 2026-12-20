/**
 * BACKEND-012: Chat Endpoint
 * Specification: ./task12.md (in this folder)
 * Run the tests: npm run test:backend:12
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";
import type { ChatMessage, LLMClient } from "../shared";

export function buildChat(messages: ChatMessage[], content: string): ChatMessage[] {
  messages.push({role: 'user', content})
  return messages;
}

// Everything below is done, you don't write it. It is a real chat server that uses your buildChat:
// every POST /messages builds the chat with buildChat, sends it to the model and remembers the answer.
// Optional: to solve the task, F5 and the tests are enough. Start it with npm run dev:backend:12.

/** Done for you: sends the conversation to the model and returns what the model wrote. */
async function ask(llm: LLMClient, messages: ChatMessage[]): Promise<string> {
  const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages });
  return answer.text;
}

// llm comes from the caller: ./server.ts (npm run dev:backend:12).
export function createApp(llm: LLMClient): Express {
  const app = express();
  app.use(express.json());
  let history: ChatMessage[] = [];

  app.post("/messages", async (req, res) => {
    const chat = buildChat(history, req.body.content);
    const answer = await ask(llm, chat);
    history = [...chat, { role: "assistant", content: answer }];
    res.json({ reply: answer });
  });

  return app;
}
