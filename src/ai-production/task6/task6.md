# Trace an Agent Run

**Task ID:** AIOPS-006 · **File:** `src/ai-production/task6/task6.ts` · **Tests:** `npm run test:aiops:6` · **Try:** F5 or `npm run try:aiops:6`

## REQUIREMENT

An agent run was slow or expensive. Which step was it? A **trace** shows it: the whole run is one **span**, and every step (a model call, a tool) is a smaller span inside it, with its cost. This is the format of OpenTelemetry, which tools like Langfuse and Datadog show as a tree.

Write `traceRun(tracer, steps)`:

- The whole run is a span with the name `"agent.run"`.
- Every step is a span **inside** it, with the step's name. Do its work with `await step.run()`, which gives the cost, and put the cost on the span as the attribute `"cost.usd"`.
- The steps run in order, one after another.
- Every span must be ended, otherwise it is not in the trace.

In this task every step works. What a failed step looks like is AIOPS-007.

## What you get

- `tracer`: makes the spans. How to use it is shown in the starter.
- `steps`: what the agent does. Each one has a `name` and `run()`.

In the examples a step is written `[name, cost]`: its `run()` gives `cost`. A third number makes `run()` wait that many milliseconds first. OUTPUT is the trace: the spans in the order they ended, and `parent` is the span they are inside. `traceRun` itself returns nothing.

## Example 1

```text
INPUT:  steps = [ ["plan", 0.25], ["getWeather", 0.5] ]
OUTPUT: [ { name: "plan", parent: "agent.run", attributes: { "cost.usd": 0.25 } },
          { name: "getWeather", parent: "agent.run", attributes: { "cost.usd": 0.5 } },
          { name: "agent.run", parent: null, attributes: {} } ]
```

**Explanation:** `plan` and `getWeather` are inside `agent.run`. It ends last, because it waits for its steps.

## Example 2

```text
INPUT:  steps = [ ["answer", 1] ]
OUTPUT: [ { name: "answer", parent: "agent.run", attributes: { "cost.usd": 1 } },
          { name: "agent.run", parent: null, attributes: {} } ]
```

**Explanation:** a run with one step is still two spans: the step and the whole run.

## Example 3

```text
INPUT:  steps = [ ["search", 0.5, 20], ["answer", 0.25] ]
OUTPUT: [ { name: "search", parent: "agent.run", attributes: { "cost.usd": 0.5 } },
          { name: "answer", parent: "agent.run", attributes: { "cost.usd": 0.25 } },
          { name: "agent.run", parent: null, attributes: {} } ]
```

**Explanation:** `search` waits 20 ms. `answer` starts only after it, so `search` ends first.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:aiops:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and the trace (OUTPUT). For another example, add its number: `npm run try:aiops:6 2`.
