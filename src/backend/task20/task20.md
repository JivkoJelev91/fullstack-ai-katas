# Wait for Approval

**Task ID:** BACKEND-020 · **File:** `src/backend/task20/task20.ts` · **Tests:** `npm run test:backend:20`

## REQUIREMENT

Before a risky step (send an email, pay) an agent stops and waits for a person. Write `continueRun(steps, run, approved)`: starting from step `run.next`, while steps are left: a `risky` step with `approved` = `false` → `run.status = "waiting"` and return `run`. Otherwise `await step.execute()`, add the result to `run.results`, `run.next + 1`; after a risky step set `approved` to `false` (one approval = one step). No steps left → `run.status = "done"`, return `run`.

## Example 1

```text
INPUT:  steps    = [ search → "found", email (risky) → "sent", log → "logged" ]
        run      = { next: 0, results: [], status: "new" }
        approved = false
OUTPUT: { next: 1, results: ["found"], status: "waiting" }
```

**Explanation:** `search` runs; `email` is risky and not approved, so it waits.

## Example 2

```text
INPUT:  steps = same as Example 1, run = { next: 1, results: ["found"], status: "waiting" }, approved = true
OUTPUT: { next: 3, results: ["found", "sent", "logged"], status: "done" }
```

**Explanation:** the approval lets `email` run, then `log`.
