# Make a New Plan

**Task ID:** AGENT-003 · **File:** `src/agents/task3/task3.ts` · **Tests:** `npm run test:agents:3` · **Try:** F5 or `npm run try:agents:3`

## REQUIREMENT

When a step fails, an agent makes a new plan that knows what went wrong. Write `runPlan(makePlan)`. `await makePlan(problem)` gives a plan: a list of steps. A step is a function: `await step()` gives a text, or throws.

- Start with `await makePlan(null)` (no problem yet) and run its steps in order. Keep the result of every step that works.
- A step throws → stop this plan (its later steps don't run), call `await makePlan(<the error's message>)` and run the new plan from its first step. The results you have stay.
- At most 2 new plans, so `makePlan` is called at most 3 times. A step of the third plan throws → throw that error.
- All steps of a plan work → return all results.

In the examples, `makePlan` is a table: which plan it gives for which `problem`. For a problem that is not in the table, it gives a plan with one step that returns `makePlan got "<problem>"`, so a wrong call shows up in OUTPUT.

## Example 1

```text
INPUT:  makePlan = null       → [returns "found Ann", throws Error("no email")]
                   "no email" → [returns "called Ann"]
OUTPUT: ["found Ann", "called Ann"]
```

**Explanation:** plan 1 gives "found Ann", then throws "no email". The new plan for "no email" gives "called Ann". `makePlan` is called 2 times.

## Example 2

```text
INPUT:  makePlan = every plan has one step that throws Error("no email (plan <N>)"), where N says which call of makePlan it is
OUTPUT: throws Error("no email (plan 3)")
```

**Explanation:** plan 1 and the 2 new plans all fail; the third one is the last allowed, so its error is thrown.

## Example 3

```text
INPUT:  makePlan = null → [returns "a", returns "b", returns "c"]
OUTPUT: ["a", "b", "c"]
```

**Explanation:** nothing fails, so there is no new plan.

## Example 4

```text
INPUT:  makePlan = null → [returns "a", throws Error("x")]
                   "x"  → [returns "b", throws Error("y")]
                   "y"  → [returns "c"]
OUTPUT: ["a", "b", "c"]
```

**Explanation:** the second new plan (the third call of `makePlan`) works.

## Example 5

```text
INPUT:  makePlan = null       → [throws Error("no email"), returns "later"]
                   "no email" → [returns "ok"]
OUTPUT: ["ok"]
```

**Explanation:** "later" comes after the step that failed, so it never runs.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:agents:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:agents:3 2`.
