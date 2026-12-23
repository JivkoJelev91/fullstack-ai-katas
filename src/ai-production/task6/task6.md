# Trace an Agent Run

**Task ID:** AIOPS-006 · **File:** `src/ai-production/task6/task6.ts` · **Tests:** `npm run test:aiops:6`

## REQUIREMENT

A trace is a tree of spans (OpenTelemetry): every model call and tool with its cost. Write `traceRun(tracer, steps)`: start the span `agent.run` with `tracer.startActiveSpan(name, callback)` (spans started inside the callback become its children). For every step in order start a span named like the step with the attribute `step.kind`, call `run()`, set `cost.usd` to its result and `span.end()`. At the end set `cost.usd` on `agent.run` to the sum, end it and return the sum. A step throws → its span and `agent.run` get `setStatus({ code: SpanStatusCode.ERROR })` and are ended (no `cost.usd`), the next steps don't run, and `traceRun` throws the same error.

## Example 1

```text
INPUT:  tracer = a tracer that records every ended span
        steps  = [ { name: "plan", kind: "model", run: returns 0.25 },
                   { name: "getWeather", kind: "tool", run: returns 0.5 } ]
OUTPUT: 0.75, and the ended spans:
        agent.run        cost.usd 0.75
        ├─ plan          step.kind "model"  cost.usd 0.25
        └─ getWeather    step.kind "tool"   cost.usd 0.5
```

## Example 2

```text
INPUT:  tracer = same as Example 1
        steps  = [ { name: "plan", kind: "model", run: returns 0.25 },
                   { name: "getWeather", kind: "tool", run: throws Error("timeout") },
                   { name: "answer", kind: "model", run: returns 1 } ]
OUTPUT: throws Error("timeout"); answer does not run; the ended spans:
        agent.run        status ERROR
        ├─ plan          step.kind "model"  cost.usd 0.25
        └─ getWeather    step.kind "tool"   status ERROR
```
