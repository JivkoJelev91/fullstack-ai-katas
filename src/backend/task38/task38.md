# Try a Failed Job Again

**Task ID:** BACKEND-038 · **File:** `src/backend/task38/task38.ts` · **Tests:** `npm run test:backend:38` · **Try:** F5 or `npm run try:backend:38`

## REQUIREMENT

A job can fail because of something temporary, like a mail server that is down for a second. So the worker tries it again, but not forever: at most `maxAttempts` times. After the last try the job stays `"failed"`, so a person can see it.

The queue from BACKEND-019 is ready in the starter. In `runNext` the oldest job is already taken, its status is `"running"` and this try is already counted in `job.attempts`. Write what comes next: call `await handler(job)`.

- It finishes → `status` is `"succeeded"` and `error` is `null`.
- It throws → `error` is the error's message, and:
  - `attempts` is less than `maxAttempts` → `status` is `"queued"` and the job's id goes to the **end** of `waiting`, so it will be tried again;
  - otherwise → `status` is `"failed"`.

## What you get

- `handler`: does the work of a job, or throws when the work failed.
- `maxAttempts`: how many times a job is tried in total.
- `job.attempts`: how many times this job was started, with this one.
- `job.error`: the message of the last error, or `null`.
- `waiting`: the ids of the jobs that wait, the oldest first.

Each example is a list of calls on one new queue, and OUTPUT is what every call returned, in order. `["get", "A"]` gives the job whose payload is `"A"`. `["runAll"]` calls `runNext` until nothing is waiting and gives how many times a job was run. `<id>` is a random id.

## Example 1

```text
THE HANDLER: the first time for job A throws Error("server is down"), then works

INPUT:  maxAttempts = 3
        calls       = [ ["enqueue", "email", "A"], ["runNext"], ["get", "A"], ["runNext"], ["get", "A"] ]
OUTPUT: [ { id: "<id>", type: "email", payload: "A", status: "queued", attempts: 0, error: null },
          true,
          { id: "<id>", type: "email", payload: "A", status: "queued", attempts: 1, error: "server is down" },
          true,
          { id: "<id>", type: "email", payload: "A", status: "succeeded", attempts: 2, error: null } ]
```

**Explanation:** the first try fails. 1 is less than 3, so A waits again. The second try works, so the old error is removed.

## Example 2

```text
THE HANDLER: always throws Error("no such address")

INPUT:  maxAttempts = 3, calls = [ ["enqueue", "email", "A"], ["runAll"], ["get", "A"] ]
OUTPUT: [ { id: "<id>", type: "email", payload: "A", status: "queued", attempts: 0, error: null },
          3,
          { id: "<id>", type: "email", payload: "A", status: "failed", attempts: 3, error: "no such address" } ]
```

**Explanation:** A is tried 3 times. After the third time 3 is not less than 3, so it is `"failed"` and doesn't wait any more.

## Example 3

```text
THE HANDLER: the first time for job A throws Error("server is down"), then works

INPUT:  maxAttempts = 3
        calls       = [ ["enqueue", "email", "A"], ["enqueue", "email", "B"], ["runNext"], ["runNext"], ["get", "A"], ["get", "B"] ]
OUTPUT: [ { id: "<id>", type: "email", payload: "A", status: "queued", attempts: 0, error: null },
          { id: "<id>", type: "email", payload: "B", status: "queued", attempts: 0, error: null },
          true,
          true,
          { id: "<id>", type: "email", payload: "A", status: "queued", attempts: 1, error: "server is down" },
          { id: "<id>", type: "email", payload: "B", status: "succeeded", attempts: 1, error: null } ]
```

**Explanation:** the first `runNext()` tries A, which fails and goes to the end, after B. So the second one runs B, and A still waits.

## Example 4

```text
THE HANDLER: always throws Error("no such address")

INPUT:  maxAttempts = 1, calls = [ ["enqueue", "email", "A"], ["runNext"], ["runNext"], ["get", "A"] ]
OUTPUT: [ { id: "<id>", type: "email", payload: "A", status: "queued", attempts: 0, error: null },
          true,
          false,
          { id: "<id>", type: "email", payload: "A", status: "failed", attempts: 1, error: "no such address" } ]
```

**Explanation:** only one try is allowed, so A is `"failed"` at once and nothing is waiting for the second `runNext()`.

## Example 5

```text
THE HANDLER: always works

INPUT:  maxAttempts = 3, calls = [ ["enqueue", "email", "A"], ["runAll"], ["get", "A"] ]
OUTPUT: [ { id: "<id>", type: "email", payload: "A", status: "queued", attempts: 0, error: null },
          1,
          { id: "<id>", type: "email", payload: "A", status: "succeeded", attempts: 1, error: null } ]
```

**Explanation:** the first try works, so there is no second one.

## See your logs

Put `console.log` anywhere in `task38.ts`, then run `npm run try:backend:38` (or open `task38.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and what every call returned (OUTPUT). For another example, add its number: `npm run try:backend:38 2`.
