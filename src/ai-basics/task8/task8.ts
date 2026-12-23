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

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// cosineSimilarity(a, b): how similar two vectors are, from -1 to 1 (bigger is more similar).
// ============================================================================

export function cosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((sum, value, i) => sum + value * b[i]!, 0);
  return dot / (Math.hypot(...a) * Math.hypot(...b));
}

// ============================================================================
// YOUR CODE: only inside this function.
// questionVector: the question as a vector. documents: { id, vector }. count: how many ids to return.
// array.sort((x, y) => ...) sorts the array itself; a negative result puts x first.
// ============================================================================

export function findBest(questionVector: number[], documents: EmbeddedDocument[], count: number): string[] {
  throw new Error("Not implemented: findBest");
}
