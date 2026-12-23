/**
 * FT-001: Prompting, RAG or Fine-Tuning
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:ft:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface UseCase {
  /** The answers need facts that change, like prices. */
  factsChange: boolean;
  /** The answers must be in a special style of your own. */
  ownStyle: boolean;
  /** How many example answers you have. */
  examples: number;
}

/** Fine-tuning needs at least this many examples. */
const ENOUGH_EXAMPLES = 500;

// ============================================================================
// YOUR CODE: only inside this function.
// useCase.factsChange and useCase.ownStyle are true or false; useCase.examples is a number.
// ============================================================================

export function recommend(useCase: UseCase): "both" | "rag" | "fine-tuning" | "prompting" {
  throw new Error("Not implemented: recommend");
}
