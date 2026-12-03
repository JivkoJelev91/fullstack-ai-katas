# Only Two at Once

**Task ID:** INT-006 · **Level:** 1 · **File:** `src/interview/task6/task6.ts` · **Tests:** `npm run test:interview:6`

You have 100 texts to send to a model. All at once gives error 429. One by one is slow. So you run a few at a time.

## runAll(jobs, limit)

**REQUIREMENT:** A job is a function that returns a promise. Run all jobs, but never more than `limit` at the same time. When one ends, start the next one right away. Return the results in the order of `jobs`.

**INPUT:** 3 jobs that take 30, 10 and 10 ms and return `"a"`, `"b"`, `"c"`, limit `2`

**OUTPUT:** `["a", "b", "c"]`

```
a  ██████
b  ██
c    ██        starts when b ends, it doesn't wait for a
```
