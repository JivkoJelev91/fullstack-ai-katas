# Trace an Agent Run

**Task ID:** AIOPS-006 · **File:** `src/ai-production/task6/task6.ts` · **Tests:** `npm run test:aiops:6` · **Try:** F5 or `npm run try:aiops:6`

## REQUIREMENT

A trace is a tree of spans (OpenTelemetry): every model call and tool of an agent run, with its cost. Write `traceRun(tracer, steps)`:

1. Start the span `agent.run` with `tracer.startActiveSpan("agent.run", async (span) => { ... })`. Spans started inside the callback become its children.
2. For every step, in order, one after another: start a span with the step's `name`, set the attribute `step.kind` to the step's `kind`, `await step.run()`, set `cost.usd` to what it returned, and end the span.
3. At the end set `cost.usd` on `agent.run` to the sum of the costs, end it and return the sum.
4. A step throws → its span and `agent.run` get `setStatus({ code: SpanStatusCode.ERROR })` and are ended, without `cost.usd`. The next steps don't run, and `traceRun` throws the same error.

In the examples `trace.ts` gives your function a tracer that records every span when it ends. A step is written `[name, kind, cost]`: its `run()` returns `cost`, or throws it if it is an `Error`; a fourth number makes `run()` wait that many ms first. OUTPUT is what `traceRun` returned (`returned`) or the message of the error it threw (`threw`), the steps whose `run()` was called (`ran`), and the spans in the order they ended (`parent` is the name of the parent span).

## Example 1

```text
INPUT:  steps = [ ["plan", "model", 0.25], ["getWeather", "tool", 0.5] ]
OUTPUT: { returned: 0.75,
          ran: ["plan", "getWeather"],
          spans: [ { name: "plan",       parent: "agent.run", attributes: { "step.kind": "model", "cost.usd": 0.25 }, error: false },
                   { name: "getWeather", parent: "agent.run", attributes: { "step.kind": "tool",  "cost.usd": 0.5 },  error: false },
                   { name: "agent.run",  parent: null,        attributes: { "cost.usd": 0.75 },                       error: false } ] }
```

**Explanation:** the trace is the tree `agent.run` (0.75) → `plan` (0.25), `getWeather` (0.5). A child ends before its parent.

## Example 2

```text
INPUT:  steps = [ ["plan", "model", 0.25], ["getWeather", "tool", Error("timeout")], ["answer", "model", 1] ]
OUTPUT: { threw: "timeout",
          ran: ["plan", "getWeather"],
          spans: [ { name: "plan",       parent: "agent.run", attributes: { "step.kind": "model", "cost.usd": 0.25 }, error: false },
                   { name: "getWeather", parent: "agent.run", attributes: { "step.kind": "tool" },                    error: true },
                   { name: "agent.run",  parent: null,        attributes: {},                                         error: true } ] }
```

**Explanation:** `getWeather` threw, so `answer` didn't run; the failed step and `agent.run` are ERROR and have no `cost.usd`.

## Example 3

```text
INPUT:  steps = [ ["answer", "model", 1] ]
OUTPUT: { returned: 1,
          ran: ["answer"],
          spans: [ { name: "answer",    parent: "agent.run", attributes: { "step.kind": "model", "cost.usd": 1 }, error: false },
                   { name: "agent.run", parent: null,        attributes: { "cost.usd": 1 },                    error: false } ] }
```

## Example 4

```text
INPUT:  steps = [ ["search", "tool", 0.5, 20], ["answer", "model", 0.25] ]
OUTPUT: { returned: 0.75,
          ran: ["search", "answer"],
          spans: [ { name: "search",    parent: "agent.run", attributes: { "step.kind": "tool",  "cost.usd": 0.5 },  error: false },
                   { name: "answer",    parent: "agent.run", attributes: { "step.kind": "model", "cost.usd": 0.25 }, error: false },
                   { name: "agent.run", parent: null,        attributes: { "cost.usd": 0.75 },                       error: false } ] }
```

**Explanation:** `search` waits 20 ms. The steps run one after another, so `answer` starts and ends only after `search` has ended.

## Example 5

```text
INPUT:  steps = [ ["plan", "model", Error("no key")], ["answer", "model", 1] ]
OUTPUT: { threw: "no key",
          ran: ["plan"],
          spans: [ { name: "plan",      parent: "agent.run", attributes: { "step.kind": "model" }, error: true },
                   { name: "agent.run", parent: null,        attributes: {},                       error: true } ] }
```

**Explanation:** the first step throws, so no step has a cost.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:aiops:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:aiops:6 2`.
