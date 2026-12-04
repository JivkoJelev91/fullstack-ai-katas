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

export function cosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((sum, value, i) => sum + value * b[i]!, 0);
  return dot / (Math.hypot(...a) * Math.hypot(...b));
}

export function searchMine(chunks: Chunk[], userId: string, queryVector: number[], count: number): string[] {
  throw new Error("Not implemented: searchMine");
}
