/**
 * BASIC-006: Collect a Stream
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:basics:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
// An AsyncIterable is read with: for await (const piece of pieces) { ... }
export async function collectStream(pieces: AsyncIterable<string>, onText: (textSoFar: string) => void): Promise<string> {
  throw new Error("Not implemented: collectStream");
}
