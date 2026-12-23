# Background Job Queue

**Task ID:** BACKEND-019 · **File:** `src/backend/task19/task19.ts` · **Tests:** `npm run test:backend:19`

## REQUIREMENT

Slow work runs later in a worker, not in the request. Write `createQueue(handler, { maxAttempts = 3 })` that returns:

- `enqueue(type, payload)`: create `{ id: randomUUID(), type, payload, status: "queued", attempts: 0, error: null }`, add it to the end of the waiting list, return it.
- `get(id)`: the job, or `undefined`.
- `runNext()`: no job waiting → `false`. Otherwise take the oldest: `status: "running"`, `attempts + 1`, `await handler(job)`. Success → `"succeeded"`, `error: null`. Throws → `error` = its message; if `attempts < maxAttempts` → `"queued"` at the end of the list, else `"failed"`. Return `true`.
- `runAll()`: `runNext()` until `false`; return the number of runs.

## Example 1

```text
INPUT:  handler = throws on A's first try
        options = { maxAttempts: 3 }
        enqueue A, enqueue B, then runNext(), runNext(), runNext(), runNext()
OUTPUT: true, true, true, false
```

**Explanation:** run 1: A fails → back to the end (1 attempt, `error` set). Run 2: B succeeds. Run 3: A succeeds (2 attempts). Run 4: nothing waiting.

## Example 2

```text
INPUT:  handler = always throws
        options = { maxAttempts: 3 }
        enqueue A, then runAll()
OUTPUT: 3   (A ends as "failed" with attempts: 3)
```
