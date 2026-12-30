# A Failed Step in the Trace

**Task ID:** AIOPS-007 · **File:** `src/ai-production/task7/task7.ts` · **Tests:** `npm run test:aiops:7` · **Try:** F5 or `npm run try:aiops:7`

## REQUIREMENT

When a step of an agent fails, you want to see in the **trace** which one it was. So its **span** gets the status ERROR. And the span must be ended after an error too: a span that is not ended is not in the trace, and exactly the failed step would be missing.

Write `inSpan(tracer, name, work)`: it does some work inside a span with this name.

- `await work()` finishes → end the span and return what `work` returned.
- It throws → set the status of the span to `SpanStatusCode.ERROR`, end the span and throw the **same error** again, so the one who called `inSpan` knows about it.

`traceRun` is ready in the starter: it uses your `inSpan` for the whole run (`"agent.run"`) and for every step inside it.

## What you get

- `tracer`: makes the spans, like in AIOPS-006.
- `name`: the name of the span.
- `work`: a function that does the work. `await work()` gives its result, or throws.

In the examples a step is written `[name, cost]`: its work gives `cost`, or throws it when it is an `Error`. In OUTPUT `total` is what `traceRun` returned (the sum of the costs), `error` is the message of the error it threw, and `spans` are the spans in the order they ended. `error: true` on a span means that its status is ERROR.

## Example 1

```text
INPUT:  steps = [ ["plan", 0.25], ["getWeather", 0.5] ]
OUTPUT: { total: 0.75, error: null,
          spans: [ { name: "plan", parent: "agent.run", error: false },
                   { name: "getWeather", parent: "agent.run", error: false },
                   { name: "agent.run", parent: null, error: false } ] }
```

**Explanation:** nothing failed. `total` is what the work of `agent.run` returned: 0.25 + 0.5.

## Example 2

```text
INPUT:  steps = [ ["plan", 0.25], ["getWeather", Error("timeout")], ["answer", 1] ]
OUTPUT: { total: null, error: "timeout",
          spans: [ { name: "plan", parent: "agent.run", error: false },
                   { name: "getWeather", parent: "agent.run", error: true },
                   { name: "agent.run", parent: null, error: true } ] }
```

**Explanation:** `getWeather` throws, so its span is an error. Your `inSpan` throws the error again, so `answer` doesn't run and `agent.run` is an error too.

## Example 3

```text
INPUT:  steps = [ ["plan", Error("no key")], ["answer", 1] ]
OUTPUT: { total: null, error: "no key",
          spans: [ { name: "plan", parent: "agent.run", error: true },
                   { name: "agent.run", parent: null, error: true } ] }
```

**Explanation:** the first step fails, so there are only two spans: this step and the whole run.

## Example 4

```text
INPUT:  steps = [ ["answer", 1] ]
OUTPUT: { total: 1, error: null,
          spans: [ { name: "answer", parent: "agent.run", error: false },
                   { name: "agent.run", parent: null, error: false } ] }
```

**Explanation:** one step and the whole run, both without an error.

## See your logs

Put `console.log` anywhere in `task7.ts`, then run `npm run try:aiops:7` (or open `task7.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and OUTPUT. For another example, add its number: `npm run try:aiops:7 2`.
