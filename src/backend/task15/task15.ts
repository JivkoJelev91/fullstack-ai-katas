/**
 * BACKEND-015: Document Upload
 * Specification: ./task15.md (in this folder)
 * Run the tests: npm run test:backend:15
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";

// queue comes from the caller: ./server.ts (npm run dev:backend:15) or the tests in tests/backend/task15.test.ts.
export function createApp(queue: string[]): Express {
  const app = express();
  app.use(express.json());

  app.post("/documents", (req, res) => {
    throw new Error("Not implemented: POST /documents");
  });

  return app;
}
