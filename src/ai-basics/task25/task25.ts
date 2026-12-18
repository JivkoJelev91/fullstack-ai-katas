/**
 * BASIC-025: Stop When Nobody Listens
 * Specification: ./task25.md (in this folder)
 * Run the tests: npm run test:basics:25
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
// for await (const piece of pieces) { ... }   leaving the loop closes the stream
export async function relay(pieces: AsyncIterable<string>, send: (piece: string) => void, signal: AbortSignal): Promise<"done" | "stopped"> {
  throw new Error("Not implemented: relay");
}
