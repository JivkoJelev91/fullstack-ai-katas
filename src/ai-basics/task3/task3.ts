/**
 * BASIC-003: Fit the History
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:basics:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface SizedMessage {
  text: string;
  tokens: number;
}

export function fitHistory(messages: SizedMessage[], maxTokens: number): SizedMessage[] {
  throw new Error("Not implemented: fitHistory");
}
