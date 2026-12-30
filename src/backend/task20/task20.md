# Wait for Approval

**Task ID:** BACKEND-020 · **File:** `src/backend/task20/task20.ts` · **Tests:** `npm run test:backend:20` · **Try:** F5 or `npm run try:backend:20`

## REQUIREMENT

Before a **risky** step (send an e-mail, pay) an agent stops and waits for a person to approve it. `run` remembers how far it got, so later it can go on from the same place.

Write `continueRun(steps, run, approved)`. It goes on from the step `run.next`, one step after another, changes `run` and returns it:

- The next step is risky and not approved → set `run.status` to `"waiting"` and stop before it.
- Otherwise run it. One approval is for **one** risky step: after it the next risky step needs a new approval.
- No steps are left → set `run.status` to `"done"`.

## What you get

- `steps`: all steps of the work. `step.risky` says if a person must approve it.
- `run`: `run.next` is the index of the next step, `run.results` are the results so far, `run.status` is where the run is.
- `approved`: `true` when a person has just approved the next risky step.

Ready in the starter: `await runNextStep(steps, run)` runs the step `run.next`, adds its result to `run.results` and adds 1 to `run.next`.

In the examples `result` is what `execute()` of the step gives, and `name` says what the step does.

## Example 1

```text
INPUT:  steps    = [ { name: "search", risky: false, result: "found" },
                     { name: "email", risky: true, result: "sent" },
                     { name: "log", risky: false, result: "logged" } ]
        run      = { next: 0, results: [], status: "new" }
        approved = false
OUTPUT: { next: 1, results: ["found"], status: "waiting" }
```

**Explanation:** `search` runs. `email` is risky and not approved, so the run waits before it.

## Example 2

```text
INPUT:  steps    = [ { name: "search", risky: false, result: "found" },
                     { name: "email", risky: true, result: "sent" },
                     { name: "log", risky: false, result: "logged" } ]
        run      = { next: 1, results: ["found"], status: "waiting" }
        approved = true
OUTPUT: { next: 3, results: ["found", "sent", "logged"], status: "done" }
```

**Explanation:** a person approved, so `email` runs, then `log`. No steps left, so `"done"`.

## Example 3

```text
INPUT:  steps    = [ { name: "email", risky: true, result: "sent" },
                     { name: "pay", risky: true, result: "paid" } ]
        run      = { next: 0, results: [], status: "new" }
        approved = true
OUTPUT: { next: 1, results: ["sent"], status: "waiting" }
```

**Explanation:** the approval is used by `email`, so `pay` needs a new one.

## Example 4

```text
INPUT:  steps    = [ { name: "search", risky: false, result: "found" },
                     { name: "email", risky: true, result: "sent" } ]
        run      = { next: 0, results: [], status: "new" }
        approved = true
OUTPUT: { next: 2, results: ["found", "sent"], status: "done" }
```

**Explanation:** `search` is not risky, so it doesn't use the approval; `email` uses it.

## Example 5

```text
INPUT:  steps    = [ { name: "pay", risky: true, result: "paid" } ]
        run      = { next: 0, results: [], status: "new" }
        approved = false
OUTPUT: { next: 0, results: [], status: "waiting" }
```

**Explanation:** the first step is already risky, so nothing runs.

## Example 6

```text
INPUT:  steps    = [ { name: "search", risky: false, result: "found" },
                     { name: "log", risky: false, result: "logged" } ]
        run      = { next: 0, results: [], status: "new" }
        approved = false
OUTPUT: { next: 2, results: ["found", "logged"], status: "done" }
```

**Explanation:** nothing is risky, so everything runs without an approval.

## See your logs

Put `console.log` anywhere in `task20.ts`, then run `npm run try:backend:20` (or open `task20.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:20 2`.
