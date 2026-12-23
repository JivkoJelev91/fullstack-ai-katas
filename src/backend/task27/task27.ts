/**
 * BACKEND-027: Who Never Wrote
 * Specification: ./task27.md (in this folder)
 * Run the tests: npm run test:backend:27
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { SqlExecutor } from "../shared";

// ============================================================================
// YOUR CODE: only inside this function.
// const { rows } = await db.query<{ id: string }>("SELECT ...");   rows is [{ id: "..." }, ...]
// ============================================================================

export async function silentUsers(db: SqlExecutor): Promise<string[]> {
  throw new Error("Not implemented: silentUsers");
}
