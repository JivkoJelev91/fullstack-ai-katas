/**
 * BACKEND-005: Load More Messages
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:backend:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { SqlExecutor } from "../shared";

export interface Message {
  seq: number;
  content: string;
}

// ============================================================================
// YOUR CODE: only inside this function.
// const { rows } = await db.query<Message>("SELECT ... $1 ... $2 ... $3", [first, second, third]);
// $1 is the first value in the list, $2 the second, $3 the third. rows is the array of rows.
// ============================================================================

export async function messagesAfter(db: SqlExecutor, conversationId: string, after: number, limit: number): Promise<Message[]> {
  throw new Error("Not implemented: messagesAfter");
}
