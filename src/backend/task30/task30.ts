/**
 * BACKEND-030: The Same List with Prisma
 * Specification: ./task30.md (in this folder)
 * Run the tests: npm run test:backend:30
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { PrismaClient } from "../../generated/prisma/client";

export interface ConversationSummary {
  title: string;
  messages: number;
}

// ============================================================================
// EXAMPLE with other tables: one author and how many books they have.
//
//   const author = await db.author.findUnique({
//     where: { email: "vazov@example.com" },
//     select: { name: true, _count: { select: { books: true } } },
//   });
//   console.log(author); // → { name: "Vazov", _count: { books: 2 } }
//
// findUnique gives one row (or null), findMany gives an array of rows.
// _count is a name from Prisma: it counts the connected rows. `books` is the name of the list in the model Author.
// ============================================================================

// ============================================================================
// YOUR CODE: only inside this function.
// db:     the Prisma client; db.conversation is the table with the conversations
// userId: the user whose conversations you return
// ============================================================================

export async function listConversations(db: PrismaClient, userId: string): Promise<ConversationSummary[]> {
  throw new Error("Not implemented: listConversations");
}
