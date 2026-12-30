// Runs traceRun of an example with a tracer that remembers every ended span (used by try.ts and the tests).
// You don't change this file.
import { context } from "@opentelemetry/api";
import { AsyncLocalStorageContextManager } from "@opentelemetry/context-async-hooks";
import { BasicTracerProvider, InMemorySpanExporter, SimpleSpanProcessor, type ReadableSpan } from "@opentelemetry/sdk-trace-base";
import { traceRun, type Step } from "./task6";

// Spans started inside startActiveSpan's function become its children (this needs a context manager).
context.setGlobalContextManager(new AsyncLocalStorageContextManager().enable());
const exporter = new InMemorySpanExporter();
const tracer = new BasicTracerProvider({ spanProcessors: [new SimpleSpanProcessor(exporter)] }).getTracer("AIOPS-006");

/** A step of an example: [name, the cost that run() gives, how many ms it waits first]. */
export type StepData = [name: string, cost: number, waitMs?: number];

/** Returns every ended span, in the order they ended. */
export async function spansOf(data: StepData[]) {
  exporter.reset();
  const steps: Step[] = data.map(([name, cost, waitMs = 0]) => ({
    name,
    async run() {
      if (waitMs) await new Promise((resolve) => setTimeout(resolve, waitMs));
      return cost;
    },
  }));
  await traceRun(tracer, steps);
  const spans = exporter.getFinishedSpans();
  const parentOf = (span: ReadableSpan) => spans.find((other) => other.spanContext().spanId === span.parentSpanContext?.spanId)?.name ?? null;
  return spans.map((span) => ({ name: span.name, parent: parentOf(span), attributes: { ...span.attributes } }));
}
