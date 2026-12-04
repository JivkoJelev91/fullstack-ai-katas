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

export async function continueRun(steps: Step[], run: Run, approved: boolean): Promise<Run> {
  throw new Error("Not implemented: continueRun");
}
