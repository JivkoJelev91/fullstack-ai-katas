/**
 * AIOPS-006: Trace an Agent Run
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:aiops:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { SpanStatusCode, type Tracer } from "@opentelemetry/api";

export interface Step {
  name: string;
  kind: "model" | "tool";
  /** Does the work and returns its cost in dollars. */
  run(): Promise<number>;
}

export async function traceRun(tracer: Tracer, steps: Step[]): Promise<number> {
  throw new Error("Not implemented: traceRun");
}
