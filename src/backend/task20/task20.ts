/**
 * BACKEND-020: Wait for Approval
 * Specification: ./task20.md (in this folder)
 * Run the tests: npm run test:backend:20
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Step {
  risky: boolean;
  execute: () => Promise<string>;
}

export interface Run {
  next: number;
  results: string[];
  status: "new" | "waiting" | "done";
}

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in continueRun, at the bottom of the file.
// ============================================================================

/** Runs the next step of the run: adds its result to run.results and moves run.next to the step after it. */
async function runNextStep(steps: Step[], run: Run): Promise<void> {
  run.results.push(await steps[run.next]!.execute());
  run.next++;
}

// ============================================================================
// YOUR CODE: only inside this function.
// steps[run.next] is the next step (undefined when there are no more). await runNextStep(steps, run) runs it.
// Change run itself and return it.
// ============================================================================

export async function continueRun(steps: Step[], run: Run, approved: boolean): Promise<Run> {
  throw new Error("Not implemented: continueRun");
}
