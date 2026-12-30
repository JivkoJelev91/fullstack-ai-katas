/**
 * BACKEND-001: Validation Middleware
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:backend:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express, type RequestHandler } from "express";
import { z } from "zod";

export const CreateConversationSchema = z.object({
  title: z.string().min(1).max(100),
  model: z.enum(["fast", "smart"]).default("fast"),
});

export function validateBody(schema: z.ZodType): RequestHandler {
  return (req, res, next) => {

    const result = schema.safeParse(req.body);
    if (!result.success) {
      const fields = result.error.issues.map(issue => issue.path[0])
      return res.status(400).send({ error: "Invalid input", fields });
    }

    req.body = result.data;
    next();
 };
}

export function createApp(): Express {
  const app = express();
  app.use(express.json());

  app.post("/conversations", validateBody(CreateConversationSchema), (req, res) => {
    res.status(201).json(req.body);
  });

  return app;
}
