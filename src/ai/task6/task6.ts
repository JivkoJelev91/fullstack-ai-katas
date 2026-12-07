/**
 * AI-006: Which Fields Need a Person
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:ai:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Field {
  value: string | null;
  /** 0 = a guess, 1 = sure */
  confidence: number;
}

export interface Review {
  accepted: Record<string, string>;
  check: string[];
}

export function splitForReview(fields: Record<string, Field>, minConfidence: number): Review {
  throw new Error("Not implemented: splitForReview");
}
