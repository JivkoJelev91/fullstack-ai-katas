/**
 * BACKEND-016: Prepare a Document for Search
 * Specification: ./task16.md (in this folder)
 * Run the tests: npm run test:backend:16
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { Embedder } from "../shared";

export interface Chunk {
  id: string;
  text: string;
  vector: number[];
}

// ============================================================================
// YOUR CODE: only inside this function.
// const vectors = await embedder.embed(list);   one vector per text of list, in the same order
// array.map((item, i) => ...) gives the item and its position i.
// ============================================================================

export async function embedChunks(documentId: string, texts: string[], embedder: Embedder): Promise<Chunk[]> {
  throw new Error("Not implemented: embedChunks");
}
