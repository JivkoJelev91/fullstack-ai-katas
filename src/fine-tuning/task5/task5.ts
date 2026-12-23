/**
 * FT-005: The Training File
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:ft:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Example {
  question: string;
  answer: string;
}

// ============================================================================
// YOUR CODE: only inside this function.
// JSON.stringify(object) gives the object as one line of text; the fields stay in the order you wrote them.
// ============================================================================

export function toJsonl(system: string, examples: Example[]): string {
  throw new Error("Not implemented: toJsonl");
}
