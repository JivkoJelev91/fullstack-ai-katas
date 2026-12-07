# Trace an Agent Run

**Task ID:** AIOPS-006 · **Level:** 1 · **File:** `src/ai-production/task6/task6.ts` · **Tests:** `npm run test:aiops:6`

A user says "the agent was slow and expensive yesterday". A log line per request does not tell you which step was the problem. A **trace** does: one tree with every model call and every tool, with its time and cost.

## Explanation

**OpenTelemetry** is the standard library for traces. Tools like Langfuse, Datadog and Grafana read its data, so you write the code once.

- A **span** is one piece of work: it has a name, a start, an end and **attributes** (key and value, for example `cost.usd: 0.25`).
- A **trace** is a tree of spans. Here the root is the whole run, `agent.run`, and each step is a child under it.

The functions you need:

- `tracer.startActiveSpan(name, callback)` starts a span and calls `callback(span)`. While the callback runs, this span is the **current** one, so spans started inside it become its children. It returns what the callback returns (a Promise too, if the callback is async).
- `span.setAttribute(key, value)` adds an attribute.
- `span.setStatus({ code: SpanStatusCode.ERROR })` marks the span as failed.
- `span.end()` closes the span. A span that is never ended is never sent, so end it also when something throws.

## traceRun(tracer, steps)

Each step has a `name`, a `kind` (`"model"` or `"tool"`) and `run()`, which does the work and returns its cost in dollars.

**REQUIREMENT:**

1. Start the span `agent.run` with `startActiveSpan`.
2. Inside it, run the steps in order. For each step start a span named like the step, with the attribute `step.kind`. Call `run()`, set the attribute `cost.usd` to the returned cost and end the span.
3. When all steps are done, set `cost.usd` on `agent.run` to the sum of the costs, end it and return the sum.
4. If a step throws:
   - its span gets the status `ERROR` and is ended (no `cost.usd`);
   - `agent.run` gets the status `ERROR` and is ended (no `cost.usd`);
   - the next steps don't run;
   - `traceRun` throws the same error.

**INPUT:** two steps

```
{ name: "plan",       kind: "model", run: returns 0.25 }
{ name: "getWeather", kind: "tool",  run: returns 0.5 }
```

**OUTPUT:** returns `0.75`, and these spans are ended:

```
agent.run          cost.usd 0.75
├─ plan            step.kind "model"  cost.usd 0.25
└─ getWeather      step.kind "tool"   cost.usd 0.5
```

**INPUT:** `plan` returns `0.25`, then `getWeather` throws `Error("timeout")`, then a step `answer`

**OUTPUT:** throws `Error("timeout")`, `answer` does not run, and these spans are ended:

```
agent.run          status ERROR
├─ plan            step.kind "model"  cost.usd 0.25
└─ getWeather      step.kind "tool"   status ERROR
```

## How to check your work

Run `npm run test:aiops:6`. The tests print every ended span: its name, its parent and its attributes.
