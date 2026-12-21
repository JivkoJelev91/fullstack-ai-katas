# At Most N at Once

**Task ID:** BASIC-026 · **File:** `src/ai-basics/task26/task26.ts` · **Tests:** `npm run test:basics:26` · **Try:** F5 or `npm run try:basics:26`

## REQUIREMENT

Too many requests at once get `429`, one by one is slow. Write `runLimited(jobs, limit)`: a job is a function that starts work when you call it and returns a Promise. Run all jobs, never more than `limit` at the same time, and start the next one as soon as one finishes. Return the results in the order of `jobs`. No jobs → `[]`. A job throws → reject with that error.

## Example 1

```text
INPUT:  limit = 2, jobs = [ 30 ms → "a", 10 ms → "b", 10 ms → "c", 10 ms → "d" ]
OUTPUT: ["a", "b", "c", "d"]
```

**Explanation:** 0 ms: jobs 0 and 1 start. 10 ms: 1 done → 2 starts. 20 ms: 2 done → 3 starts. 30 ms: all done. In groups of two it would take 40 ms.

## Example 2

```text
INPUT:  limit = 3, jobs = [ 30 ms → "result 0", 20 ms → "result 1", 10 ms → "result 2" ]
OUTPUT: ["result 0", "result 1", "result 2"]
```

**Explanation:** job 2 finishes first, but the results follow the order of `jobs`.

## Example 3

```text
INPUT:  jobs = [], limit = 2
OUTPUT: []
```

## See your logs

Put `console.log` anywhere in `task26.ts`, then run `npm run try:basics:26` (or open `task26.ts` and press **F5**). It calls `runLimited` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:26 2`.
