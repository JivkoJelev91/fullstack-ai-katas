/**
 * AIOPS-007: A Failed Step in the Trace
 * Specification: ./task7.md (in this folder)
 * Run the tests: npm run test:aiops:7
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { SpanStatusCode, type Tracer } from "@opentelemetry/api";

export interface Step {
  name: string;
  /** Does the work and gives its cost in dollars, or throws. */
  run(): Promise<number>;
}

// Ready: the whole run is one span, and every step is a span inside it. Gives the sum of the costs.
export async function traceRun(tracer: Tracer, steps: Step[]): Promise<number> {
  return inSpan(tracer, "agent.run", async () => {
    let total = 0;
    for (const step of steps) total += await inSpan(tracer, step.name, () => step.run());
    return total;
  });
}

// ============================================================================
// YOUR CODE: only inside startActiveSpan, in place of the throw.
// span.setStatus({ code: SpanStatusCode.ERROR })   marks the span as failed
// span.end()                                       ends the span
// What you return here is what inSpan returns.
// ============================================================================
export async function inSpan(tracer: Tracer, name: string, work: () => Promise<number>): Promise<number> {
  return tracer.startActiveSpan(name, async (span) => {
    throw new Error("Not implemented: inSpan");
  });
}
