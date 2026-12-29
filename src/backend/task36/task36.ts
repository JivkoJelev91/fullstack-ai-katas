/**
 * BACKEND-036: Count the Messages
 * Specification: ./task36.md (in this folder)
 * Run the tests: npm run test:backend:36
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";
import type { PrismaClient } from "../../generated/prisma/client";

// ============================================================================
// EXAMPLE with other tables: every author and how many books they have.
// The books are in another table, Book. Each book has an authorId: the id of its author.
//
//   const authors = await db.author.findMany({
//     select: { name: true, _count: { select: { books: true } } },
//     orderBy: { id: "asc" },
//   });
//   console.log(authors); // → [ { name: "Vazov", _count: { books: 2 } }, { name: "Aleko", _count: { books: 1 } } ]
//
// _count is a name from Prisma: "count the connected rows". You don't choose this name.
// books is the name of the list in the model Author (prisma/schema.prisma).
// ============================================================================

// ============================================================================
// SCHEMA of the tables for this task (from prisma/schema.prisma). In the code they are db.conversation and db.message.
//
//   model Conversation {
//     id       Int       @id @default(autoincrement())
//     title    String
//     userId   String                                   // the id of the user who owns it
//     user     User      @relation(fields: [userId], references: [id], onDelete: Cascade)
//     messages Message[]                                // a link to the messages, not a column
//   }
//
//   model Message {
//     id             Int          @id @default(autoincrement())   // created by itself, you don't pass it
//     role           String                                       // "user" or "assistant"
//     text           String       @db.VarChar(50)                 // at most 50 characters
//     conversationId Int                                          // the id of its conversation
//     conversation   Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)
//   }
// ============================================================================

// db comes from the caller: ./server.ts (npm run dev:backend:36) or the tests in tests/backend/task36.test.ts.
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

  // YOUR CODE: only inside this route.
  app.get("/conversations", async (_req, res) => {
    const userId = res.locals.userId;

    const user = await db.user.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    // Ready: the conversations of the user, the newest first. It reads one table. Add the number of messages to it.
    const conversations = await db.conversation.findMany({
      where: { userId },
      orderBy: { id: "desc" },
      select: { id: true, title: true, _count: { select: { messages: true } } },
    });

    // Prisma gives { id, title, _count: { messages: 3 } }, the client gets { id, title, messages: 3 }.
    return res.json(conversations.map(({ id, title, _count }) => ({ id, title, messages: _count.messages })));
  });

  return app;
}
