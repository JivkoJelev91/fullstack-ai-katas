/**
 * BASIC-027: Prompt A or Prompt B
 * Specification: ./task27.md (in this folder)
 * Run the tests: npm run test:basics:27
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Case {
  question: string;
  expected: string;
}

export type Answer = (question: string) => Promise<string>;

export interface Comparison {
  a: number;
  b: number;
  winner: "A" | "B" | "tie";
}

// ============================================================================
// YOUR CODE: only inside compare. answerA(question) and answerB(question) return a Promise<string>.
// ============================================================================
export async function compare(cases: Case[], answerA: Answer, answerB: Answer): Promise<Comparison> {
  throw new Error("Not implemented: compare");
}
