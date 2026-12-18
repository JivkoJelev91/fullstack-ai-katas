/**
 * BACKEND-028: Messages per Day
 * Specification: ./task28.md (in this folder)
 * Run the tests: npm run test:backend:28
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { SqlExecutor } from "../shared";

export interface DayCount {
  day: string;
  count: number;
}

// const { rows } = await db.query<DayCount>("SQL ... $1", [chatId]);
export async function messagesPerDay(db: SqlExecutor, chatId: string): Promise<DayCount[]> {
  throw new Error("Not implemented: messagesPerDay");
}
