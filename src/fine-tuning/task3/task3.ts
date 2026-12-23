/**
 * FT-003: What the Model Learns
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:ft:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Token {
  /** The number of this piece of text. */
  id: number;
  /** Who wrote it. */
  role: "system" | "user" | "assistant";
}

/** The label that means "don't learn this". */
const IGNORE = -100;

// ============================================================================
// YOUR CODE: only inside this function.
// tokens: the pieces of one conversation, in order.
// ============================================================================

export function makeLabels(tokens: Token[]): number[] {
  throw new Error("Not implemented: makeLabels");
}
