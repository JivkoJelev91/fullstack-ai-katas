/**
 * BACKEND-013: Streaming Replies over SSE
 * Specification: ./task13.md (in this folder)
 * Run the tests: npm run test:backend:13
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";

// answer comes from the caller: ./server.ts (npm run dev:backend:13) or the tests in tests/backend/task13.test.ts.
export function createApp(answer: AsyncIterable<string>): Express {
  const app = express();

  app.post("/chat", async (req, res) => {
    throw new Error("Not implemented: POST /chat");
  });

  return app;
}
