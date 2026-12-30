/**
 * BACKEND-031: My Conversations
 * Specification: ./task31.md (in this folder)
 * Run the tests: npm run test:backend:31
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";
import type { PrismaClient } from "../../generated/prisma/client";

// ============================================================================
// EXAMPLE with another table: the books of one author, A to Z.
//
//   const authorId = 1;
//   const books = await db.book.findMany({
//     where: { authorId: authorId },           // only the rows where the column authorId is 1
//     orderBy: { title: "asc" },               // "asc" = A to Z or 1, 2, 3; "desc" = the other way round
//     select: { title: true, isbn: true },     // only these columns
//   });
//   console.log(books); // → [ { title: "Epic of the Forgotten", isbn: "11" }, { title: "Under the Yoke", isbn: "12" } ]
//
// One author by id:
//
//   const author = await db.author.findUnique({ where: { id: authorId } });
//   console.log(author); // → { id: 1, name: "Vazov" }
//
// findMany gives an array of rows, [] when no row fits. findUnique gives one row, null when there is no such row.
// ============================================================================

// db comes from the caller: ./server.ts (npm run dev:backend:31) or the tests in tests/backend/task31.test.ts.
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

  // YOUR CODE: from here to `return app`. The user who asks: res.locals.userId
  app.get("/conversations", async (_req, res) => {
    const userId = res.locals.userId;

    const user = await db.user.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const users = await db.conversation.findMany({
      where: { userId },
      orderBy: { id: "desc" },
      select: { id: true, title: true },
    });
    return res.send(users);
  });

  // After all the routes: only a request that no route has answered gets here.
  app.use((_req, res) => {
    res.status(404).json({ error: "Route not found" });
  });

  return app;
}
