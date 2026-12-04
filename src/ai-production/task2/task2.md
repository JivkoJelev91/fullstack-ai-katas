# How Slow Is It

**Task ID:** AIOPS-002 · **Level:** 1 · **File:** `src/ai-production/task2/task2.ts` · **Tests:** `npm run test:aiops:2`

The average time hides the slow answers. Teams look at **p95**: 95% of the answers are this fast or faster.

## Explanation

If 9 answers take 1 second and one takes 60, the average is almost 7 seconds, and no user has waited 7 seconds. Percentiles show what users really feel.

Be careful: without a compare function, `sort` compares numbers as text, so `10` comes before `9`.

## percentile(times, percent)

**REQUIREMENT:**

1. Sort the times, the fastest first.
2. Compute the place: `percent / 100 * <how many times there are>`, rounded **up**.
3. Return the time in this place (the first place is 1).

| times | percent | Place | OUTPUT |
| --- | --- | --- | --- |
| `[30, 10, 20, 40]` | 50 | 2 | `20` |
| `[100, 9, 10]` | 95 | 2.85 → 3 | `100` |
