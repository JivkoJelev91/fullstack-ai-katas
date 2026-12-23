/**
 * AI-004: Read a Broken Stream
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:ai:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */

// ============================================================================
// YOUR CODE: only inside this function.
// chunks: the pieces of the answer as the network cut them, in order.
// An event: 'data: ' + JSON like {"text":"Hel"} + '\n\n'. Return the text of every complete event.
// ============================================================================

export async function readTexts(chunks: string[]): Promise<string[]> {
 return [...chunks.join("").matchAll(/data: (.*)\n\n/g)]
  .map((m) => JSON.parse(m[1]!).text);
}
