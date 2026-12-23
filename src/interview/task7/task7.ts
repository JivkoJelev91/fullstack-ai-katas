/**
 * INT-007: The Plan of an Agent
 * Specification: ./task7.md (in this folder)
 * Run the tests: npm run test:interview:7
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Step {
  name: string;
  /** The names of the steps that must run before this one. */
  needs: string[];
}

// ============================================================================
// YOUR CODE: only inside this function.
// steps: the plan, in any order.
// ============================================================================

export function stepOrder(steps: Step[]): string[] {
  throw new Error("Not implemented: stepOrder");
}
