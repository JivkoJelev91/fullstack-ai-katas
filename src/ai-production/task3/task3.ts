/**
 * AIOPS-003: The Same Question at Once
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:aiops:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
// ============================================================================
// YOUR CODE: only inside this function.
// running.get(question) is the promise of a question that is asked now (undefined when there is none).
// ============================================================================

export async function askOnce(
  question: string,
  running: Map<string, Promise<string>>,
  ask: (question: string) => Promise<string>,
): Promise<string> {
  throw new Error("Not implemented: askOnce");
}
