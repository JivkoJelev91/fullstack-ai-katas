/**
 * BACKEND-017: Search Only My Documents
 * Specification: ./task17.md (in this folder)
 * Run the tests: npm run test:backend:17
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Chunk {
  userId: string;
  text: string;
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
// array.filter((item) => ...) keeps the items for which the function gives true.
// array.sort((x, y) => ...) sorts the array itself; a negative result puts x first. array.slice(0, n) takes the first n.
// ============================================================================

export function searchMine(chunks: Chunk[], userId: string, queryVector: number[], count: number): string[] {
  throw new Error("Not implemented: searchMine");
}
