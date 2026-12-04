/**
 * FT-003: What the Model Learns
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:ft:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Token {
  id: number;
  role: "system" | "user" | "assistant";
}

export function makeLabels(tokens: Token[]): number[] {
  throw new Error("Not implemented: makeLabels");
}
