/**
 * SDK-004: Stream to the Browser
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:sdk:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { streamText, type LanguageModel } from "ai";
import express, { type Express } from "express";

// YOUR CODE: only inside the POST /chat route below.
// How the AI SDK streams:
// const result = streamText({ model, prompt });
// for await (const piece of result.textStream) { ... }
//
// res.type("text/plain")  sets the Content-Type
// res.write(piece)        sends one piece
// res.end()               closes the response
// model comes from the caller: ./server.ts (npm run dev:sdk:4) or the tests in tests/ai-sdk/task4.test.ts.
export function createApp(model: LanguageModel): Express {
  const app = express();
  app.use(express.json());

  app.post("/chat", async (req, res) => {
    throw new Error("Not implemented: POST /chat");
  });

  return app;
}
