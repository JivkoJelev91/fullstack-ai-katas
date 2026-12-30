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

// ============================================================================
// SCHEMA of the tables for this task (from prisma/schema.prisma). You delete from db.conversation.
//
//   model Conversation {
//     id     Int    @id @default(autoincrement())
//     title  String
//     userId String                                 // the id of the user who owns it
//   }
//
//   model Message {
//     id             Int @id @default(autoincrement())
//     conversationId Int                            // the id of its conversation
//     conversation   Conversation @relation(..., onDelete: Cascade)   // deleted together with its conversation
//   }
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

  // HELPER: ready, don't change it. await countRows() gives how many rows are in the database now, like { conversations: 1, messages: 2 }.
  async function countRows(): Promise<{ conversations: number; messages: number }> {
    return { conversations: await db.conversation.count(), messages: await db.message.count() };
  }

  app.delete("/conversations/:id", async (req, res) => {
    // Ready: the id from the address and the user who asks.
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: "Invalid id" });
      return;
    }
    const userId: string = res.locals.userId;

    const deleted = await db.conversation.deleteMany({ where: { id, userId } });
    console.log(deleted)

    if (deleted.count === 0) {
      return res.status(404).send({ error: "Conversation not found", left: await countRows() });
    }

    return res.send({ 'left': await countRows()})

  });

  return app;
}
