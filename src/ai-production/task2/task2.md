# How Slow Is It

**Task ID:** AIOPS-002 · **File:** `src/ai-production/task2/task2.ts` · **Tests:** `npm run test:aiops:2`

## REQUIREMENT

The average hides slow answers; p95 = 95% of answers are this fast or faster. Write `percentile(times, percent)`: sort the times, fastest first (give `sort` a compare function, or `10` comes before `9`); the place is `percent / 100 * times.length` rounded up; return the time at that place (the first place is 1).

## Example 1

```text
INPUT:  times = [30, 10, 20, 40], percent = 50
OUTPUT: 20
```

**Explanation:** sorted 10, 20, 30, 40; place 0.5 × 4 = 2 → 20.

## Example 2

```text
INPUT:  times = [100, 9, 10], percent = 95
OUTPUT: 100
```

**Explanation:** sorted 9, 10, 100; place 2.85 → 3 → 100.
