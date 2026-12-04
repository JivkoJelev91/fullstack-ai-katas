/**
 * FT-002: Clean the Examples
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:ft:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Example {
  question: string;
  answer: string;
}

// JSON.parse throws when the text is not valid JSON.
export function cleanExamples(file: string): Example[] {
  throw new Error("Not implemented: cleanExamples");
}
