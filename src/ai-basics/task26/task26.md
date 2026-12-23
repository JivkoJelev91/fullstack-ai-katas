# At Most N at Once

**Task ID:** BASIC-026 · **File:** `src/ai-basics/task26/task26.ts` · **Tests:** `npm run test:basics:26` · **Try:** F5 or `npm run try:basics:26`

## REQUIREMENT

You have many requests for the model. Sending all at once gets `429 Too Many Requests`; sending them one by one is slow. Write `runLimited(jobs, limit)`: run every job, at most `limit` at the same time, and return their results in the order of `jobs`.

- At the start, start `limit` jobs (all of them, if there are fewer).
- Every time a job finishes, start the next job that has not started yet. Don't wait for the others.
- A job throws → throw its error.

A job is a function: `job()` starts it and gives a Promise, and `await` of that Promise gives its result. `job()` without `await` starts it and goes on at once, so several jobs can run at the same time. `await Promise.all([...])` waits until all the Promises in the array are done.

- `jobs`: the jobs, in order. In the examples each job waits some milliseconds, then returns its name and how many jobs were running when it started: `"a (1 running)"`. So the OUTPUT shows if more than `limit` ran at once.
- `limit`: the most jobs running at the same time.

## Example 1

```text
INPUT:  jobs  = [a, b, c, d]
                a: takes 100 ms, b: 20 ms, c: 20 ms, d: 20 ms
        limit = 2
OUTPUT: ["a (1 running)", "b (2 running)", "c (2 running)", "d (2 running)"]
```

**Explanation:** a and b start at 0 ms. b finishes at 20 ms, so c starts (a and c run). c finishes at 40 ms, so d starts (a and d run). Never more than 2.

## Example 2

```text
INPUT:  jobs  = [x, y, z]
                x: takes 60 ms, y: 40 ms, z: 20 ms
        limit = 3
OUTPUT: ["x (1 running)", "y (2 running)", "z (3 running)"]
```

**Explanation:** all three start at once. z finishes first, but the results follow the order of `jobs`.

## Example 3

```text
INPUT:  jobs  = [p, q, r]
                p: takes 10 ms, q: 10 ms, r: 10 ms
        limit = 1
OUTPUT: ["p (1 running)", "q (1 running)", "r (1 running)"]
```

**Explanation:** with `limit = 1` every job waits for the one before it.

## Example 4

```text
INPUT:  jobs  = []
        limit = 2
OUTPUT: []
```

## Example 5

```text
INPUT:  jobs  = [ok, fail]
                ok: takes 10 ms, fail: throws Error("429 Too Many Requests")
        limit = 2
OUTPUT: throws Error("429 Too Many Requests")
```

## See your logs

Put `console.log` in `task26.ts`, then run `npm run try:basics:26` (or press **F5** in `task26.ts`): it runs Example 1. Another example: `npm run try:basics:26 2`. `console.log(jobs[i])` shows `[AsyncFunction: job a, takes 100 ms]`.
