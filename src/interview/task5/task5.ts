/**
 * INT-005: A Cache with a Limit
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:interview:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
// ============================================================================
// YOUR CODE: only inside this class.
// limit: the most answers to keep. You can add your own fields to the class.
// ============================================================================

export class AnswerCache {
  constructor(private readonly limit: number) {}

  get(question: string): string | undefined {
    throw new Error("Not implemented: get");
  }

  set(question: string, answer: string): void {
    throw new Error("Not implemented: set");
  }
}
