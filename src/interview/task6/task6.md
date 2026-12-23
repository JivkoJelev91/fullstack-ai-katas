# Only Two at Once

**Task ID:** INT-006 · **File:** `src/interview/task6/task6.ts` · **Tests:** `npm run test:interview:6` · **Try:** F5 or `npm run try:interview:6`

## REQUIREMENT

A common interview question for AI engineers: all requests to the model at once give `429 Too Many Requests`, and one by one is slow. You solved it in BASIC-026; now do it without looking, like in an interview. Write `runAll(jobs, limit)`: run all jobs and return their results in the order of `jobs`.

- Never more than `limit` jobs run at the same time.
- When a job ends, start the next one right away. Don't wait for the other running jobs.

A job is a function: `job()` starts it and gives a Promise with its result. In the examples a job waits some milliseconds, then returns its name and which jobs were running when it started, itself included: `"b (running: a, b)"`.

## Example 1

```text
INPUT:  jobs  = [a, b, c, d]
                a: takes 120 ms, b: 30 ms, c: 30 ms, d: 30 ms
        limit = 2
OUTPUT: ["a (running: a)", "b (running: a, b)", "c (running: a, c)", "d (running: a, d)"]
```

**Explanation:** a and b start. b ends at 30 ms, so c starts at once, while a still runs. c ends at 60 ms, so d starts.

## Example 2

```text
INPUT:  jobs  = [x, y, z]
                x: takes 20 ms, y: 20 ms, z: 20 ms
        limit = 1
OUTPUT: ["x (running: x)", "y (running: y)", "z (running: z)"]
```

**Explanation:** with `limit = 1` the jobs run one by one.

## Example 3

```text
INPUT:  jobs  = [p, q, r]
                p: takes 90 ms, q: 60 ms, r: 30 ms
        limit = 10
OUTPUT: ["p (running: p)", "q (running: p, q)", "r (running: p, q, r)"]
```

**Explanation:** there are only 3 jobs, so all start at once. r ends first, but the results are in the order of `jobs`.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:interview:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:interview:6 2`.
