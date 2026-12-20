# Only Two at Once

**Task ID:** INT-006 · **File:** `src/interview/task6/task6.ts` · **Tests:** `npm run test:interview:6`

## REQUIREMENT

All at once gives error 429, one by one is slow. Write `runAll(jobs, limit)`: a job is a function that returns a promise. Run all jobs, never more than `limit` at once; when one ends, start the next right away. Return the results in the order of `jobs`.

## Example 1

```text
INPUT:  jobs = [ 60 ms → "a", 10 ms → "b", 10 ms → "c" ], limit = 2
OUTPUT: ["a", "b", "c"]
```

**Explanation:** a and b start; when b ends (10 ms), c starts at once, without waiting for a.
