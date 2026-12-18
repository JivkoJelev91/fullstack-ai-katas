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

export function toJsonl(system: string, examples: Example[]): string {
  throw new Error("Not implemented: toJsonl");
}
