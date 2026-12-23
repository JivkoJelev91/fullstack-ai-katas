/**
 * RAG-004: Filter for a Vector Database
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:rag:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Filter {
  must: Array<{ key: string; match: { value: string } | { any: string[] } }>;
}

// ============================================================================
// YOUR CODE: only inside this function.
// Return a plain object: { must: [ ... ] }.
// ============================================================================

export function buildFilter(companyId: string, documentIds: string[]): Filter {
  throw new Error("Not implemented: buildFilter");
}
