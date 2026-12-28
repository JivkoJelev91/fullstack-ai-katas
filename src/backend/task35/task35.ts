/**
 * BACKEND-035: Delete a Conversation
 * Specification: ./task35.md (in this folder)
 * Run the tests: npm run test:backend:35
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";
import type { PrismaClient } from "../../generated/prisma/client";

// ============================================================================
// EXAMPLE with another table: the shop deletes the products it doesn't have any more. There are two.
//
//   const deleted = await db.product.deleteMany({ where: { stock: 0 } });
//   console.log(deleted); // → { count: 2 }
//
// deleteMany deletes every row that fits all of `where` and says how many there were. No such row → { count: 0 }, not an error.
// ============================================================================

// db comes from the caller: ./server.ts (npm run dev:backend:35) or the tests in tests/backend/task35.test.ts.
export function createApp(db: PrismaClient): Express {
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
  app.delete("/conversations/:id", async (req, res) => {
    const id = Number(req.params.id);

    throw new Error("Not implemented: DELETE /conversations/:id");
  });

  // Ready: the conversations of the user who asks.
  app.get("/conversations", async (_req, res) => {
    const conversations = await db.conversation.findMany({
      where: { userId: res.locals.userId },
      orderBy: { id: "asc" },
      select: { id: true, title: true },
    });
    res.json(conversations);
  });

  return app;
}
