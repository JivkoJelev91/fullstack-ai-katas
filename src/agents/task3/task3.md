# Make a New Plan

**Task ID:** AGENT-003 · **File:** `src/agents/task3/task3.ts` · **Tests:** `npm run test:agents:3` · **Try:** F5 or `npm run try:agents:3`

## REQUIREMENT

When a step fails, an agent doesn't go on blindly. It makes a **new plan** that knows what went wrong. Write `runPlan(makePlan)`:

- Get the first plan with `await makePlan(null)` (no problem yet) and run it.
- A step fails → get a new plan with `await makePlan(<the error's message>)` and run it from its first step. The results you already have stay.
- At most 2 new plans, so `makePlan` is called at most 3 times. The third plan fails too → throw its error.
- All steps of a plan work → return all results.

## What you get

- `makePlan`: makes a plan, a list of steps. You give it the problem, or `null` the first time.

Ready in the starter: `await runSteps(steps, results)` runs the steps of one plan in order and adds their results to `results`. It gives `null` when all of them worked. When a step fails, it stops there and gives the error.

In the examples `plans` are the plans `makePlan` gives: the first for `null`, the second for the message of the first error, and so on. In a plan a text is a step that returns it, and an `Error` is a step that throws it. For a wrong problem `makePlan` gives a plan with one step that returns `makePlan got "<problem>"`, so you see the mistake in OUTPUT.

## Example 1

```text
INPUT:  plans = [ ["found Ann", Error("no email")],
                  ["called Ann"] ]
OUTPUT: ["found Ann", "called Ann"]
```

**Explanation:** plan 1 gives "found Ann", then throws "no email". The new plan for "no email" gives "called Ann". `makePlan` is called 2 times.

## Example 2

```text
INPUT:  plans = [ [Error("no email (plan 1)")],
                  [Error("no email (plan 2)")],
                  [Error("no email (plan 3)")] ]
OUTPUT: throws Error("no email (plan 3)")
```

**Explanation:** plan 1 and the 2 new plans all fail; the third one is the last allowed, so its error is thrown.

## Example 3

```text
INPUT:  plans = [ ["a", "b", "c"] ]
OUTPUT: ["a", "b", "c"]
```

**Explanation:** nothing fails, so there is no new plan.

## Example 4

```text
INPUT:  plans = [ ["a", Error("x")],
                  ["b", Error("y")],
                  ["c"] ]
OUTPUT: ["a", "b", "c"]
```

**Explanation:** the second new plan (the third call of `makePlan`) works.

## Example 5

```text
INPUT:  plans = [ [Error("no email"), "later"],
                  ["ok"] ]
OUTPUT: ["ok"]
```

**Explanation:** "later" comes after the step that failed, so it never runs.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:agents:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:agents:3 2`.
