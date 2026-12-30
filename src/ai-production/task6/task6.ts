/**
 * AIOPS-006: Trace an Agent Run
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:aiops:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { Tracer } from "@opentelemetry/api";

export interface Step {
  name: string;
  /** Does the work and gives its cost in dollars. */
  run(): Promise<number>;
}

// ============================================================================
// YOUR CODE: only inside this function. This is how a span is made, here for making tea:
//
//   await tracer.startActiveSpan("make tea", async (span) => {
//     span.setAttribute("cups", 2);
//     span.end();
//   });
//
// A span that is started inside this function { ... } is a child of "make tea".
// ============================================================================
export async function traceRun(tracer: Tracer, steps: Step[]): Promise<void> {
  throw new Error("Not implemented: traceRun");
}
