/**
 * BASIC-019: Wait and Try Again
 * Specification: ./task19.md (in this folder)
 * Run the tests: npm run test:basics:19
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export async function retry(call: () => Promise<string>, tries: number, wait: (seconds: number) => Promise<void>): Promise<string> {
  for (let i = 0; i < tries; i++) {
    try {
      return await call(); // it works → return right away, no more tries
    } catch (error) {
      if (i === tries - 1) throw error; // the last try → throw its own error, without waiting
      await wait(i + 1); // i starts at 0: after try 1 → wait(1), after try 2 → wait(2)
    }
  }
  throw new Error("tries must be at least 1"); // only when tries is 0: the loop never ran
}
