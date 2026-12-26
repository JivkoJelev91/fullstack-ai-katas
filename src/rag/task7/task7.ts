/**
 * RAG-007: Order the Chunks Again
 * Specification: ./task7.md (in this folder)
 * Run the tests: npm run test:rag:7
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */

/** The reranker: how well one chunk matches the question, from 0 to 1. */
export type Score = (question: string, chunk: string) => Promise<number>;

// ============================================================================
// YOUR CODE: only inside this function.
// question: what the user asks. chunks: what the search found, in its order.
// score: the reranker; await score(question, chunk) gives a number for one chunk.
// keep: how many chunks to return.
// ============================================================================

export async function rerank(question: string, chunks: string[], score: Score, keep: number): Promise<string[]> {
  throw new Error("Not implemented: rerank");
}
