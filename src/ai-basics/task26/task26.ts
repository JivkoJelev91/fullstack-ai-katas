/**
 * BASIC-026: At Most N at Once
 * Specification: ./task26.md (in this folder)
 * Run the tests: npm run test:basics:26
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export type Job<T> = () => Promise<T>;

// await Promise.all(promises) waits until every promise is done
export async function runLimited<T>(jobs: Job<T>[], limit: number): Promise<T[]> {
  throw new Error("Not implemented: runLimited");
}
