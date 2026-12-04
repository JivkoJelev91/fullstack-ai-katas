/**
 * BACKEND-006: Both or Nothing
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:backend:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { SqlDatabase } from "../shared";

export async function saveExchange(db: SqlDatabase, question: string, answer: string | null): Promise<void> {
  throw new Error("Not implemented: saveExchange");
}
