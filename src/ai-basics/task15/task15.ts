/**
 * BASIC-015: Score by Category
 * Specification: ./task15.md (in this folder)
 * Run the tests: npm run test:basics:15
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface EvalResult {
  category: string;
  expected: string;
  actual: string;
}

// ============================================================================
// YOUR CODE: only inside this function.
// ============================================================================

export function scoreByCategory(results: EvalResult[]): Record<string, number> {
  throw new Error("Not implemented: scoreByCategory");
}
