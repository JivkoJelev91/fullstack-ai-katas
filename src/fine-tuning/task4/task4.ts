/**
 * FT-004: Wait for the Training
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:ft:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Job {
  status: "running" | "done" | "failed";
  model: string;
}

export async function waitForModel(getJob: () => Promise<Job>, wait: () => Promise<void>): Promise<string> {
  throw new Error("Not implemented: waitForModel");
}
