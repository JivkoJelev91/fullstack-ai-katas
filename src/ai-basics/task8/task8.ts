/**
 * BASIC-008: Find the Best Documents
 * Specification: ./task8.md (in this folder)
 * Run the tests: npm run test:basics:8
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface EmbeddedDocument {
  id: string;
  vector: number[];
}

export function cosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((sum, value, i) => sum + value * b[i]!, 0);
  return dot / (Math.hypot(...a) * Math.hypot(...b));
}

export function findBest(questionVector: number[], documents: EmbeddedDocument[], count: number): string[] {
  throw new Error("Not implemented: findBest");
}
