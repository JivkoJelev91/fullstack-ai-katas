import { context, SpanStatusCode } from "@opentelemetry/api";
import { AsyncLocalStorageContextManager } from "@opentelemetry/context-async-hooks";
import { BasicTracerProvider, InMemorySpanExporter, SimpleSpanProcessor, type ReadableSpan } from "@opentelemetry/sdk-trace-base";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { traceRun, type Step } from "../../src/ai-production/task6/task6";

const exporter = new InMemorySpanExporter();
const provider = new BasicTracerProvider({ spanProcessors: [new SimpleSpanProcessor(exporter)] });
const realTracer = provider.getTracer("AIOPS-006");
/** The same tracer, printed as "[tracer]" in INPUT. */
const tracer = Object.assign(Object.create(realTracer) as typeof realTracer, { toJSON: () => "[tracer]" });
const contextManager = new AsyncLocalStorageContextManager();

beforeAll(() => {
  context.setGlobalContextManager(contextManager.enable());
});
afterAll(() => {
  context.disable();
});
beforeEach(() => exporter.reset());

const step = (name: string, kind: Step["kind"], cost: number | Error) => ({
  name,
  kind,
  run: vi.fn(async () => {
    if (cost instanceof Error) throw cost;
    return cost;
  }),
  /** How the step is printed in INPUT. */
  toJSON: () => ({ name, kind, run: cost instanceof Error ? `throws Error("${cost.message}")` : `returns ${cost}` }),
});

/** The ended spans in a short form, also printed as OUTPUT. */
function endedSpans() {
  const spans = exporter.getFinishedSpans();
  const nameOf = (span: ReadableSpan) => spans.find((other) => other.spanContext().spanId === span.parentSpanContext?.spanId)?.name ?? null;
  const result = spans.map((span) => ({
    name: span.name,
    parent: nameOf(span),
    attributes: { ...span.attributes },
    error: span.status.code === SpanStatusCode.ERROR,
  }));
  (globalThis as { testLog?: string[] }).testLog?.push(`OUTPUT: ended spans ${JSON.stringify(result)}`);
  return result;
}

const byName = (spans: ReturnType<typeof endedSpans>, name: string) => spans.find((span) => span.name === name);

describe("AIOPS-006", () => {
  it("returns the total cost", async () => {
    expect(await traceRun(tracer, [step("plan", "model", 0.25), step("getWeather", "tool", 0.5)])).toBe(0.75);
  });

  it("makes one span for the run and one for each step", async () => {
    await traceRun(tracer, [step("plan", "model", 0.25), step("getWeather", "tool", 0.5)]);
    const spans = endedSpans();
    expect(spans.map((span) => span.name).sort()).toEqual(["agent.run", "getWeather", "plan"]);
  });

  it("puts the steps under agent.run", async () => {
    await traceRun(tracer, [step("plan", "model", 0.25), step("getWeather", "tool", 0.5)]);
    const spans = endedSpans();
    expect(byName(spans, "agent.run")?.parent).toBeNull();
    expect(byName(spans, "plan")?.parent).toBe("agent.run");
    expect(byName(spans, "getWeather")?.parent).toBe("agent.run");
  });

  it("sets step.kind and cost.usd on each step", async () => {
    await traceRun(tracer, [step("plan", "model", 0.25), step("getWeather", "tool", 0.5)]);
    const spans = endedSpans();
    expect(byName(spans, "plan")?.attributes).toEqual({ "step.kind": "model", "cost.usd": 0.25 });
    expect(byName(spans, "getWeather")?.attributes).toEqual({ "step.kind": "tool", "cost.usd": 0.5 });
  });

  it("sets the total cost on agent.run", async () => {
    await traceRun(tracer, [step("plan", "model", 0.25), step("getWeather", "tool", 0.5)]);
    expect(byName(endedSpans(), "agent.run")?.attributes).toEqual({ "cost.usd": 0.75 });
  });

  it("runs the steps in order, one after the other", async () => {
    const order: string[] = [];
    const slow = { name: "a", kind: "model" as const, toJSON: () => ({ name: "a", kind: "model", run: "waits 20 ms, returns 0" }), run: async () => { await new Promise((r) => setTimeout(r, 20)); order.push("a"); return 0; } };
    const fast = { name: "b", kind: "tool" as const, toJSON: () => ({ name: "b", kind: "tool", run: "returns 0" }), run: async () => { order.push("b"); return 0; } };
    await traceRun(tracer, [slow, fast]);
    expect(order).toEqual(["a", "b"]);
  });

  it("returns 0 and ends agent.run when there are no steps", async () => {
    expect(await traceRun(tracer, [])).toBe(0);
    expect(endedSpans()).toEqual([{ name: "agent.run", parent: null, attributes: { "cost.usd": 0 }, error: false }]);
  });

  it("throws the step's error and stops", async () => {
    const answer = step("answer", "model", 1);
    const error = new Error("timeout");
    await expect(traceRun(tracer, [step("plan", "model", 0.25), step("getWeather", "tool", error), answer])).rejects.toBe(error);
    expect(answer.run).not.toHaveBeenCalled();
  });

  it("marks the failed step and agent.run as ERROR and ends them", async () => {
    await traceRun(tracer, [step("plan", "model", 0.25), step("getWeather", "tool", new Error("timeout")), step("answer", "model", 1)]).catch(() => {});
    const spans = endedSpans();
    expect(spans.map((span) => span.name).sort()).toEqual(["agent.run", "getWeather", "plan"]);
    expect(byName(spans, "plan")).toEqual({ name: "plan", parent: "agent.run", attributes: { "step.kind": "model", "cost.usd": 0.25 }, error: false });
    expect(byName(spans, "getWeather")).toEqual({ name: "getWeather", parent: "agent.run", attributes: { "step.kind": "tool" }, error: true });
    expect(byName(spans, "agent.run")).toEqual({ name: "agent.run", parent: null, attributes: {}, error: true });
  });
});
