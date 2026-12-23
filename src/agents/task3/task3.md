# Make a New Plan

**Task ID:** AGENT-003 · **File:** `src/agents/task3/task3.ts` · **Tests:** `npm run test:agents:3`

## REQUIREMENT

When a step fails, an agent makes a new plan that knows what went wrong. Write `runPlan(makePlan)`: `makePlan(problem)` returns steps (functions that return a text or throw). Start with `makePlan(null)`, run its steps in order and keep every result. A step throws → `makePlan(<the error's message>)` and run the new plan from its first step, keeping the results you have. At most 2 new plans; a step throws after that → throw its error. All steps of a plan work → return all results.

## Example 1

```text
INPUT:  makePlan = makePlan(null) → steps: returns "found Ann", throws Error("no email")
                   makePlan("no email") → steps: returns "called Ann"
OUTPUT: ["found Ann", "called Ann"]
```

**Explanation:** `makePlan` is called 2 times: with `null`, then with the error's message.

## Example 2

```text
INPUT:  makePlan = every plan has one step that always throws Error("no email")
OUTPUT: throws Error("no email")
```

**Explanation:** `makePlan` is called 3 times: the first plan and 2 new ones.
