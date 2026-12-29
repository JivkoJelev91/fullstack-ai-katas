# Background Job Queue

**Task ID:** BACKEND-019 · **File:** `src/backend/task19/task19.ts` · **Tests:** `npm run test:backend:19` · **Try:** F5 or `npm run try:backend:19`

## REQUIREMENT

Slow work (reading a document, sending e-mails) runs later in a worker, not inside the request. Write `createQueue(handler, { maxAttempts })`: it returns a queue with four methods. `handler(job)` is the slow work: `await handler(job)` finishes, or throws when the work failed. `maxAttempts` is 3 when it is not given.

- `enqueue(type, payload)`: create the job `{ id: randomUUID(), type, payload, status: "queued", attempts: 0, error: null }`, put its id at the end of the waiting list, and return the job.
- `get(id)`: the job with this id, or `undefined`.
- `runNext()`: nothing is waiting → return `false`. Otherwise take the oldest waiting job, set `status: "running"` and add 1 to `attempts`, then `await handler(job)`:
  - it finishes → `status: "succeeded"`, `error: null`;
  - it throws → `error` = the error's message; then if `attempts < maxAttempts` → `status: "queued"` and its id goes to the end of the waiting list (it will be tried again), else `status: "failed"`.
  - Then return `true`.
- `runAll()`: call `runNext()` until it gives `false`; return how many jobs it ran.

This is a "design" task, like LRU Cache on LeetCode: each example is a list of calls on one new queue, and OUTPUT is what every call returned, in order. A call is `[<method>, <its parameters>]`: `["enqueue", "ingest", "A"]` is `enqueue("ingest", "A")`. `["get", "A"]` is `get` with the id of the job that `enqueue(..., "A")` returned. `<id>` is a random id.

## Example 1

```text
THE HANDLER: the first time for job A throws Error("temporary failure"), then works

INPUT:  maxAttempts = 3
        calls       = [ ["enqueue", "ingest", "A"], ["enqueue", "ingest", "B"], ["runNext"], ["get", "A"],
                        ["runNext"], ["get", "A"], ["runAll"], ["get", "A"] ]
OUTPUT: [ { id: "<id>", type: "ingest", payload: "A", status: "queued", attempts: 0, error: null },
          { id: "<id>", type: "ingest", payload: "B", status: "queued", attempts: 0, error: null },
          true,
          { id: "<id>", type: "ingest", payload: "A", status: "queued", attempts: 1, error: "temporary failure" },
          true,
          { id: "<id>", type: "ingest", payload: "A", status: "queued", attempts: 1, error: "temporary failure" },
          1,
          { id: "<id>", type: "ingest", payload: "A", status: "succeeded", attempts: 2, error: null } ]
```

**Explanation:** the first `runNext()` runs A (the oldest); it fails, so A goes back to the end of the list, after B. The second `runNext()` runs B, so A is still waiting. `runAll()` runs A again, which works now: 1 run.

## Example 2

```text
THE HANDLER: always throws Error("always broken")

INPUT:  maxAttempts = 3, calls = [ ["enqueue", "email", "A"], ["runAll"], ["get", "A"] ]
OUTPUT: [ { id: "<id>", type: "email", payload: "A", status: "queued", attempts: 0, error: null },
          3,
          { id: "<id>", type: "email", payload: "A", status: "failed", attempts: 3, error: "always broken" } ]
```

**Explanation:** A is tried 3 times; after the third failure `attempts` is not less than 3, so it is `"failed"` and is not tried again.

## Example 3

```text
THE HANDLER: always works

INPUT:  maxAttempts = undefined, calls = [ ["enqueue", "ingest", "A"], ["runNext"], ["runNext"], ["get", "nope"] ]
OUTPUT: [ { id: "<id>", type: "ingest", payload: "A", status: "queued", attempts: 0, error: null },
          true,
          false,
          undefined ]
```

**Explanation:** A runs once; then nothing is waiting, so `false`. There is no job with the id `"nope"`.

## Example 4

```text
THE HANDLER: works when the job's status is "running", otherwise throws Error("status was <status>")

INPUT:  maxAttempts = 1, calls = [ ["enqueue", "ingest", "A"], ["runNext"], ["get", "A"] ]
OUTPUT: [ { id: "<id>", type: "ingest", payload: "A", status: "queued", attempts: 0, error: null },
          true,
          { id: "<id>", type: "ingest", payload: "A", status: "succeeded", attempts: 1, error: null } ]
```

**Explanation:** the status must be `"running"` before `handler` is called.

## See your logs

Put `console.log` anywhere in `task19.ts`, then run `npm run try:backend:19` (or open `task19.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and what every call returned (OUTPUT). For another example, add its number: `npm run try:backend:19 2`.
