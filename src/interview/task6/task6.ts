/**
 * INT-006: Only Two at Once
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:interview:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
// ============================================================================
// YOUR CODE: only inside this function.
// jobs[0]() without await starts a job and goes on at once; the Promise it gives has the result.
// ============================================================================

export async function runAll<T>(jobs: Array<() => Promise<T>>, limit: number): Promise<T[]> {
  throw new Error("Not implemented: runAll");
}
