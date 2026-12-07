/**
 * BACKEND-002: Centralized Error Handling
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:backend:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import e from "express";
import express, { type ErrorRequestHandler, type Express, type RequestHandler } from "express";

/** An error that is safe to show to the client, with the HTTP status to use. */
export class AppError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Not found") {
    super(404, message);
    this.name = "NotFoundError";
  }
}

export class BadRequestError extends AppError {
  constructor(message = "Bad request") {
    super(400, message);
    this.name = "BadRequestError";
  }
}

export interface Conversation {
  id: string;
  title: string;
}

export interface ConversationRepository {
  /** Resolves to null when there is no conversation with that id. */
  findById(id: string): Promise<Conversation | null>;
}

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  res.status(500).json({ error: "Internal server error" });
};

// Everything below is done.

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({ error: "Not found" });
};

// repo comes from the caller: ./server.ts (npm run dev:backend:2) or the tests in tests/backend/task2.test.ts.
export function createApp(repo: ConversationRepository): Express {
  const app = express();

  app.get("/conversations/:id", async (req, res) => {
    const conversation = await repo.findById(req.params.id);
    if (!conversation) throw new NotFoundError("Conversation not found");
    res.json(conversation);
  });

  // The order matters: first the routes, then these two.
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
