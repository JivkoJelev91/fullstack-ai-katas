/**
 * BASIC-019: Wait and Try Again
 * Specification: ./task19.md (in this folder)
 * Run the tests: npm run test:basics:19
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export async function retry(call: () => Promise<string>, tries: number, wait: (seconds: number) => Promise<void>): Promise<string> {
  throw new Error("Not implemented: retry");
}
