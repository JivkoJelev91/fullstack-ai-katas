# Make a New Plan

**Task ID:** AGENT-003 · **Level:** 2 · **File:** `src/agents/task3/task3.ts` · **Tests:** `npm run test:agents:3`

An agent makes a plan and follows it. When a step fails, it makes a new plan that knows what went wrong.

## runPlan(makePlan)

**REQUIREMENT:** `makePlan(problem)` returns a list of steps. A step is a function that returns a text or throws.

1. Get the first plan with `makePlan(null)`.
2. Run its steps in order, and keep every result.
3. If a step throws, get a new plan with `makePlan(<the error's message>)` and run it from its first step. Keep the results you already have.
4. You may make a new plan 2 times. If a step throws after that, throw its error.
5. When all steps of a plan work, return all results.

**INPUT and OUTPUT:**

| Plan | Steps |
| --- | --- |
| `makePlan(null)` | returns `"found Ann"`, then throws `Error("no email")` |
| `makePlan("no email")` | returns `"called Ann"` |

The result is `["found Ann", "called Ann"]`.

**Calls:** `runPlan` is called **once**. Inside it `makePlan` is called **2 times**: first `makePlan(null)`, then `makePlan("no email")`.

If every step always throws, `makePlan` is called 3 times (the first plan and 2 new ones).
