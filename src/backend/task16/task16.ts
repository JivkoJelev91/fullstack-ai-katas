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

export async function embedChunks(documentId: string, texts: string[], embedder: Embedder): Promise<Chunk[]> {
  throw new Error("Not implemented: embedChunks");
}
