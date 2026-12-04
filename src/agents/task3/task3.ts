/**
 * AGENT-003: Make a New Plan
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:agents:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export type Step = () => Promise<string>;

export async function runPlan(makePlan: (problem: string | null) => Promise<Step[]>): Promise<string[]> {
  throw new Error("Not implemented: runPlan");
}
