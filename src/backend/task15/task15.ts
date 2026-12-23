/**
 * BACKEND-015: Document Upload
 * Specification: ./task15.md (in this folder)
 * Run the tests: npm run test:backend:15
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";

// ============================================================================
// YOUR CODE: only inside app.post("/documents", ...).
// queue comes from the caller: ./server.ts (npm run dev:backend:15) or the tests. It already has documents.
// req.body is the JSON body. res.status(202).json({ ... }) answers with a status and a body.
// ============================================================================
export function createApp(queue: string[]): Express {
  const app = express();
  app.use(express.json());

  app.post("/documents", (req, res) => {
    throw new Error("Not implemented: POST /documents");
  });

  return app;
}
