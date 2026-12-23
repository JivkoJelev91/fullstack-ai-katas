/**
 * AGENT-003: Make a New Plan
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:agents:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export type Step = () => Promise<string>;

// ============================================================================
// YOUR CODE: only inside this function.
// const steps = await makePlan(problem);   problem is null the first time, then the message of the error
// await step() gives the text of a step, or throws. (error as Error).message is the text of an error.
// ============================================================================

export async function runPlan(makePlan: (problem: string | null) => Promise<Step[]>): Promise<string[]> {
  throw new Error("Not implemented: runPlan");
}
