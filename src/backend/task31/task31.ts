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
// EXAMPLE with other tables: the authors with a Bulgarian email and how many books each one has.
//
//   const authors = await db.author.findMany({
//     where: { email: { endsWith: ".bg" } },
//     orderBy: { name: "asc" },                                // "asc" = A to Z, "desc" = Z to A
//     select: { name: true, _count: { select: { books: true } } },
//   });
//   console.log(authors); // → [ { name: "Aleko", _count: { books: 1 } }, { name: "Vazov", _count: { books: 4 } } ]
//
// findMany gives an array of rows. select says which columns you want.
// _count is a name from Prisma: it counts the connected rows. `books` is the name of the list in the model Author.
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

  // YOUR CODE: only inside this route. The user who asks: res.locals.userId
  app.get("/conversations", async (_req, res) => {
    throw new Error("Not implemented: GET /conversations");
  });

  return app;
}
