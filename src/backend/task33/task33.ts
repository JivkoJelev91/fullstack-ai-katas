/**
 * BACKEND-033: Save the Question and the Answer
 * Specification: ./task33.md (in this folder)
 * Run the tests: npm run test:backend:33
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express, type NextFunction, type Request, type Response } from "express";
import type { PrismaClient } from "../../generated/prisma/client";

// ============================================================================
// EXAMPLE with other tables: a customer buys the pen with the sku "B2". One piece less in the shop and a new order,
// both or neither.
//
//   await db.$transaction([
//     db.product.update({ where: { sku: "B2" }, data: { stock: { decrement: 1 } } }),
//     db.order.create({ data: { customerId: 1, totalCents: 150 } }),
//   ]);
//
// $transaction gets an array of queries, without await in front of each one, and runs them in order.
// If one of them fails, everything is undone and $transaction throws the error.
//
// One row that must fit two things, or null when there is none:
//   const order = await db.order.findFirst({ where: { id: 1, customerId: 7 } });
// ============================================================================

/** The model: gets the user's text and gives the answer, or throws. */
export type Ask = (text: string) => Promise<string>;

// db and ask come from the caller: ./server.ts (npm run dev:backend:33) or the tests in tests/backend/task33.test.ts.
export function createApp(db: PrismaClient, ask: Ask): Express {
  const app = express();
  app.use(express.json());

  // Ready: the caller's user id comes from the x-user-id header (a stand-in for a real login).
  app.use((req, res, next) => {
    const userId = req.header("x-user-id");
    if (!userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    res.locals.userId = userId;
    next();
  });

  // YOUR CODE: only inside this route. The user who asks: res.locals.userId
  app.post("/conversations/:id/messages", async (req, res) => {
    const conversationId = Number(req.params.id);
    if (!Number.isInteger(conversationId)) {
      res.status(400).json({ error: "Invalid id" });
      return;
    }
    const text: unknown = req.body?.text; // whatever the client sent, maybe not a string

    throw new Error("Not implemented: POST /conversations/:id/messages");
  });

  // Ready: the saved messages of a conversation.
  app.get("/conversations/:id/messages", async (req, res) => {
    const messages = await db.message.findMany({
      where: { conversationId: Number(req.params.id), conversation: { userId: res.locals.userId } },
      orderBy: { id: "asc" },
      select: { role: true, text: true },
    });
    res.json(messages);
  });

  // Ready: every error that your route throws comes here.
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.log("500:", err instanceof Error ? err.message.trim() : err);
    res.status(500).json({ error: "Something went wrong" });
  });

  return app;
}
