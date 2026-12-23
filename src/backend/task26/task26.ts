/**
 * BACKEND-026: Save or Update
 * Specification: ./task26.md (in this folder)
 * Run the tests: npm run test:backend:26
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { SqlExecutor } from "../shared";

// ============================================================================
// YOUR CODE: only inside this function.
// await db.query("SQL ... $1 ... $2", [first, second]);   $1 is the first value in the list
// ============================================================================

export async function saveSetting(db: SqlExecutor, key: string, value: string): Promise<void> {
  throw new Error("Not implemented: saveSetting");
}
