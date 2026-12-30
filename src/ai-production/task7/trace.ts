// Runs traceRun of an example with a tracer that remembers every ended span (used by try.ts and the tests).
// You don't change this file.
import { SpanStatusCode, context } from "@opentelemetry/api";
import { AsyncLocalStorageContextManager } from "@opentelemetry/context-async-hooks";
import { BasicTracerProvider, InMemorySpanExporter, SimpleSpanProcessor, type ReadableSpan } from "@opentelemetry/sdk-trace-base";
import { traceRun, type Step } from "./task7";

// Spans started inside startActiveSpan's function become its children (this needs a context manager).
context.setGlobalContextManager(new AsyncLocalStorageContextManager().enable());
const exporter = new InMemorySpanExporter();
const tracer = new BasicTracerProvider({ spanProcessors: [new SimpleSpanProcessor(exporter)] }).getTracer("AIOPS-007");

/** A step of an example: [name, the cost that run() gives or the error it throws]. */
export type StepData = [name: string, cost: number | Error];

/** Returns what traceRun returned or the message of the error it threw, and every ended span in the order they ended. */
export async function spansOf(data: StepData[]) {
  exporter.reset();
  const steps: Step[] = data.map(([name, cost]) => ({
    name,
    async run() {
      if (cost instanceof Error) throw cost;
      return cost;
    },
  }));
  let total: number | null = null;
  let error: string | null = null;
  try {
    total = await traceRun(tracer, steps);
  } catch (thrown) {
    if (!data.some(([, cost]) => cost === thrown)) throw thrown; // not the error of a step: show it as it is
    error = (thrown as Error).message;
  }
  const spans = exporter.getFinishedSpans();
  const parentOf = (span: ReadableSpan) => spans.find((other) => other.spanContext().spanId === span.parentSpanContext?.spanId)?.name ?? null;
  return { total, error, spans: spans.map((span) => ({ name: span.name, parent: parentOf(span), error: span.status.code === SpanStatusCode.ERROR })) };
}
