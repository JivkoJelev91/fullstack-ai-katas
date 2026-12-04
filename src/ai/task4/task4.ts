/**
 * AI-004: Read a Broken Stream
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:ai:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
// Read the chunks with: for await (const chunk of chunks) { ... }
export async function readTexts(chunks: AsyncIterable<string>): Promise<string[]> {
  throw new Error("Not implemented: readTexts");
}
