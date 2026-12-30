/**
 * BACKEND-034: Load a Long Conversation
 * Specification: ./task34.md (in this folder)
 * Run the tests: npm run test:backend:34
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";
import type { PrismaClient } from "../../generated/prisma/client";

const PAGE_SIZE = 3; // messages in one page

// ============================================================================
// EXAMPLE with another table: the first two books of author 1 after the year 1890.
//
//   const books = await db.book.findMany({
//     where: { authorId: 1, publishedYear: { gt: 1890 } },   // gt = greater than
//     orderBy: { publishedYear: "asc" },
//     take: 2,                                               // at most 2 rows
//     select: { title: true, publishedYear: true },
//   });
//   console.log(books); // → [ { title: "Under the Yoke", publishedYear: 1894 }, { title: "New Land", publishedYear: 1896 } ]
// ============================================================================

// ============================================================================
// SCHEMA of the table for this task (from prisma/schema.prisma). In the code it is db.message.
//
//   model Message {
//     id             Int    @id @default(autoincrement())
//     role           String                                // "user" or "assistant"
//     text           String
//     conversationId Int                                   // the id of its conversation
//   }
// ============================================================================

// db comes from the caller: ./server.ts (npm run dev:backend:34) or the tests in tests/backend/task34.test.ts.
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

  app.get("/conversations/:id/messages", async (req, res) => {
    const conversationId = Number(req.params.id);
    if (!Number.isInteger(conversationId)) {
      res.status(400).json({ error: "Invalid id" });
      return;
    }
    const after = Number(req.query.after ?? 0);

    if(!Number.isInteger(after) || after < 0){
      return res.status(400).send({ 'error': 'After is not valid!'})
    }

    const conversation = await db.conversation.findFirst({ where: { id: conversationId, userId: res.locals.userId } });
    if (!conversation) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }

    const rows  = await db.message.findMany({
      where: { conversationId, id: { gt: after }},
      orderBy: { id: 'asc' },
      take: PAGE_SIZE + 1,
      select: { id: true, text: true}
    })

    const messages = rows.slice(0, PAGE_SIZE); // връщаме само 3
    const next = rows.length > PAGE_SIZE ? messages[PAGE_SIZE - 1]?.id : null;

    return res.send({ messages, next });
  });

  return app;
}
