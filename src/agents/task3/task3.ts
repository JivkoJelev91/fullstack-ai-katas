/**
 * AGENT-003: Make a New Plan
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:agents:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export type Step = () => Promise<string>;

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in runPlan, at the bottom of the file.
// ============================================================================

/**
 * Runs the steps in order and adds the result of every step that works to `results`.
 * Gives null when all steps worked. When a step throws, it stops there and gives this error.
 */
export async function runSteps(steps: Step[], results: string[]): Promise<Error | null> {
  for (const step of steps) {
    try {
      results.push(await step());
    } catch (error) {
      return error as Error;
    }
  }
  return null;
}

// ============================================================================
// YOUR CODE: only inside this function.
// const steps = await makePlan(problem);   problem is null the first time, then the message of the error
// const error = await runSteps(steps, results);   null, or the error of the step that failed
// ============================================================================

export async function runPlan(makePlan: (problem: string | null) => Promise<Step[]>): Promise<string[]> {
  throw new Error("Not implemented: runPlan");
}
