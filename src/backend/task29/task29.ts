/**
 * BACKEND-029: Last Message of Every Chat
 * Specification: ./task29.md (in this folder)
 * Run the tests: npm run test:backend:29
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { SqlExecutor } from "../shared";

export interface LastMessage {
  chatId: string;
  content: string;
}

// const { rows } = await db.query<LastMessage>("SQL ...");
export async function lastMessages(db: SqlExecutor): Promise<LastMessage[]> {
  throw new Error("Not implemented: lastMessages");
}
