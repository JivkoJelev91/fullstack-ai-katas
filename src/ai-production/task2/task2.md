# How Slow Is It

**Task ID:** AIOPS-002 · **File:** `src/ai-production/task2/task2.ts` · **Tests:** `npm run test:aiops:2` · **Try:** F5 or `npm run try:aiops:2`

## REQUIREMENT

The average hides slow answers; p95 = 95% of answers are this fast or faster. Write `percentile(times, percent)`: sort the times, fastest first (give `sort` a compare function, or `10` comes before `9`); the place is `percent / 100 * times.length` rounded up; return the time at that place (the first place is 1).

## Example 1

```text
INPUT:  percentile(times, percent)
        times   = [30, 10, 20, 40]
        percent = 50
OUTPUT: 20
```

**Explanation:** sorted 10, 20, 30, 40; place 0.5 × 4 = 2 → 20.

## Example 2

```text
INPUT:  percentile(times, percent)
        times   = [100, 9, 10]
        percent = 95
OUTPUT: 100
```

**Explanation:** sorted 9, 10, 100 (as numbers, not as text); place 2.85 → 3 → 100.

## Example 3

```text
INPUT:  percentile(times, percent)
        times   = [4, 3, 2, 1]
        percent = 25
OUTPUT: 1
```

**Explanation:** sorted 1, 2, 3, 4; place 0.25 × 4 = 1 → 1.

## Example 4

```text
INPUT:  percentile(times, percent)
        times   = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
        percent = 90
OUTPUT: 90
```

**Explanation:** place 0.9 × 10 = 9 → 90.

## Example 5

```text
INPUT:  percentile(times, percent)
        times   = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
        percent = 92
OUTPUT: 100
```

**Explanation:** place 0.92 × 10 = 9.2, rounded up → 10 → 100 (not 9).

## See your logs

Put `console.log` anywhere in `task2.ts`, then run `npm run try:aiops:2` (or open `task2.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:aiops:2 2`.
