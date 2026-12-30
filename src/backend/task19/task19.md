# Background Job Queue

**Task ID:** BACKEND-019 · **File:** `src/backend/task19/task19.ts` · **Tests:** `npm run test:backend:19` · **Try:** F5 or `npm run try:backend:19`

## REQUIREMENT

Slow work (reading a document, sending an e-mail) must not run inside the request: the person would wait. The request only puts a **job** in a **queue**, and a **worker** runs the jobs later, one by one, the oldest first.

`createQueue(handler)` gives a queue with three methods. `get` is ready. Write the other two:

- `enqueue(type, payload)`: make the job `{ id: randomUUID(), type, payload, status: "queued" }`, save it in `jobs`, put its id at the end of `waiting`, and return the job.
- `runNext()`: one step of the worker. Nothing is waiting → return `false`. Otherwise take the oldest waiting job, set its status to `"running"`, do the work with `await handler(job)`, set its status to `"succeeded"` and return `true`.

In this task the work never fails. What happens when it fails is BACKEND-038.

## What you get

- `handler`: does the slow work. You call it with a job: `await handler(job)`.
- `type`: what kind of work it is, like `"email"`.
- `payload`: the data for the work, like `"ana@example.com"`.
- `jobs`: ready in the starter, all jobs by id (a `Map`).
- `waiting`: ready in the starter, the ids of the jobs that wait, the oldest first.

Each example is a list of calls on one new queue, and OUTPUT is what every call returned, in order. `["enqueue", "email", "A"]` is `enqueue("email", "A")`. `["get", "A"]` is `get` with the id of the job whose payload is `"A"`. `<id>` is a random id.

## Example 1

```text
INPUT:  calls = [ ["enqueue", "email", "A"], ["get", "A"], ["runNext"], ["get", "A"] ]
OUTPUT: [ { id: "<id>", type: "email", payload: "A", status: "queued" },
          { id: "<id>", type: "email", payload: "A", status: "queued" },
          true,
          { id: "<id>", type: "email", payload: "A", status: "succeeded" } ]
```

**Explanation:** after `enqueue` the job only waits. `runNext()` does its work, so then it is `"succeeded"`.

## Example 2

```text
INPUT:  calls = [ ["enqueue", "email", "A"], ["enqueue", "report", "B"], ["runNext"], ["get", "A"], ["get", "B"] ]
OUTPUT: [ { id: "<id>", type: "email", payload: "A", status: "queued" },
          { id: "<id>", type: "report", payload: "B", status: "queued" },
          true,
          { id: "<id>", type: "email", payload: "A", status: "succeeded" },
          { id: "<id>", type: "report", payload: "B", status: "queued" } ]
```

**Explanation:** one `runNext()` runs one job, the oldest: A. B still waits.

## Example 3

```text
INPUT:  calls = [ ["enqueue", "email", "A"], ["runNext"], ["runNext"] ]
OUTPUT: [ { id: "<id>", type: "email", payload: "A", status: "queued" },
          true,
          false ]
```

**Explanation:** the first `runNext()` runs A. Then nothing is waiting, so the second one gives `false`.

## Example 4

```text
THE HANDLER: saves the status that the job has while it runs, in job.payload

INPUT:  calls = [ ["enqueue", "email", "A"], ["runNext"], ["get", "A"] ]
OUTPUT: [ { id: "<id>", type: "email", payload: "A", status: "queued" },
          true,
          { id: "<id>", type: "email", payload: "it was running", status: "succeeded" } ]
```

**Explanation:** the status is `"running"` before `handler` starts, so a person who asks at that moment sees that the work is going on.

## See your logs

Put `console.log` anywhere in `task19.ts`, then run `npm run try:backend:19` (or open `task19.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and what every call returned (OUTPUT). For another example, add its number: `npm run try:backend:19 2`.
