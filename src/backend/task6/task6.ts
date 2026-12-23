/**
 * BACKEND-006: Both or Nothing
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:backend:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { SqlDatabase } from "../shared";

// ============================================================================
// YOUR CODE: only inside this function.
// await db.transaction(async (tx) => { ... });   inside, every query goes through tx, not db
// await tx.query("INSERT INTO ... VALUES ($1, $2)", [first, second]);
// ============================================================================

export async function saveExchange(db: SqlDatabase, question: string, answer: string | null): Promise<void> {
  // your code here
}
