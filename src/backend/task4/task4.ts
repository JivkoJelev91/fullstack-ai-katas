/**
 * BACKEND-004: Count the Messages
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:backend:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { SqlExecutor } from "../shared";

export interface ConversationSummary {
  title: string;
  messages: number;
}

export async function listConversations(db: SqlExecutor, userId: string): Promise<ConversationSummary[]> {
  throw new Error("Not implemented: listConversations");
}
