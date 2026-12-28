// Runs traceRun of an example with a tracer that records every ended span (used by try.ts and the tests).
// You don't change this file.
import { context, SpanStatusCode } from "@opentelemetry/api";
import { AsyncLocalStorageContextManager } from "@opentelemetry/context-async-hooks";
import { BasicTracerProvider, InMemorySpanExporter, SimpleSpanProcessor, type ReadableSpan } from "@opentelemetry/sdk-trace-base";
import { traceRun, type Step } from "./task6";

// Spans started inside startActiveSpan's callback become its children (this needs a context manager).
context.setGlobalContextManager(new AsyncLocalStorageContextManager().enable());
const exporter = new InMemorySpanExporter();
const tracer = new BasicTracerProvider({ spanProcessors: [new SimpleSpanProcessor(exporter)] }).getTracer("AIOPS-006");

/** A step of an example: [name, kind, its cost or the error it throws, how many ms it waits first]. */
export type StepData = [name: string, kind: Step["kind"], cost: number | Error, waitMs?: number];

export interface Ended {
  name: string;
  parent: string | null;
  attributes: Record<string, unknown>;
  error: boolean;
}

/** Returns every ended span, in the order they ended. Throws when traceRun does not throw the error of a step. */
export async function spansOf(steps: StepData[]) {
  exporter.reset();
  const stepError = steps.map(([, , cost]) => cost).find((cost) => cost instanceof Error);
  const list: Step[] = steps.map(([name, kind, cost, waitMs = 0]) => ({
    name,
    kind,
    async run() {
      if (waitMs) await new Promise((resolve) => setTimeout(resolve, waitMs));
      if (cost instanceof Error) throw cost;
      return cost;
    },
  }));
  let thrown: unknown;
  try {
    await traceRun(tracer, list);
  } catch (error) {
    if (error !== stepError) throw error;
    thrown = error;
  }
  if (stepError && !thrown) throw new Error(`traceRun must throw the error of the step: ${stepError.message}`);
  const spans = exporter.getFinishedSpans();
  const nameOf = (span: ReadableSpan) => spans.find((other) => other.spanContext().spanId === span.parentSpanContext?.spanId)?.name ?? null;
  const ended: Ended[] = spans.map((span) => ({ name: span.name, parent: nameOf(span), attributes: { ...span.attributes }, error: span.status.code === SpanStatusCode.ERROR }));
  return ended;
}
