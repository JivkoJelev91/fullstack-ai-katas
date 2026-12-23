/**
 * BASIC-026: At Most N at Once
 * Specification: ./task26.md (in this folder)
 * Run the tests: npm run test:basics:26
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */

// A job: job() starts it and gives a Promise; await job() gives its result.
export type Job<T> = () => Promise<T>;

// ============================================================================
// YOUR CODE: only inside this function.
// jobs: the jobs, in order. limit: the most jobs running at the same time.
// job() without await starts a job and goes on at once.
// await Promise.all([...]) waits until all the Promises in the array are done.
// ============================================================================

export async function runLimited<T>(jobs: Job<T>[], limit: number): Promise<T[]> {
  throw new Error("Not implemented: runLimited");
}
