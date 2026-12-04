# Wait for Approval

**Task ID:** BACKEND-020 · **Level:** 1 · **File:** `src/backend/task20/task20.ts` · **Tests:** `npm run test:backend:20`

An agent does its steps one by one. Before a risky step (send an email, pay money) it must stop and wait for a person.

## continueRun(steps, run, approved)

**REQUIREMENT:** `run.next` is the position of the next step. Repeat while there are steps left:

1. If the step is `risky` and `approved` is `false`, set `run.status` to `"waiting"` and return `run`.
2. Do the step: `await step.execute()`. Add the result to `run.results` and add 1 to `run.next`.
3. The approval is only for one risky step, so after a risky step set `approved` to `false`.

When no steps are left, set `run.status` to `"done"` and return `run`.

**INPUT:** the steps `search`, `email` (risky) and `log`. The run starts as `{ next: 0, results: [], status: "new" }`

| Call | OUTPUT |
| --- | --- |
| `continueRun(steps, run, false)` | `{ next: 1, results: ["found"], status: "waiting" }` |
| `continueRun(steps, run, true)` | `{ next: 3, results: ["found", "sent", "logged"], status: "done" }` |
