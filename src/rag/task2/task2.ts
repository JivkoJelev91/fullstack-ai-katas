/**
 * RAG-002: Only What Changed
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:rag:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
// ============================================================================
// YOUR CODE: only inside this function.
// saved, now: objects document id → text. Object.keys(obj) gives the keys in order; key in obj says if a key is there.
// ============================================================================

export function whatChanged(saved: Record<string, string>, now: Record<string, string>): { embed: string[]; remove: string[] } {
  throw new Error("Not implemented: whatChanged");
}
