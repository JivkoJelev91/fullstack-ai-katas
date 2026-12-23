# Cost and Speed in the Report

**Task ID:** BASIC-028 · **File:** `src/ai-basics/task28/task28.ts` · **Tests:** `npm run test:basics:28` · **Try:** F5 or `npm run try:basics:28`

## REQUIREMENT

An eval report shows how many passed, what it cost and how long it took. Write `report(runs, price)`: return `{ passed, total, cost, averageMs }`. `passed` = runs with `passed: true`, `total` = all runs, `cost` = for every run `inputTokens / 1000000 * price.input + outputTokens / 1000000 * price.output`, added (not rounded), `averageMs` = average `ms` with `Math.round`.

## Example 1

```text
INPUT:  report(runs, price)
        runs  = [ { passed: true, inputTokens: 250000, outputTokens: 125000, ms: 800 },
                  { passed: false, inputTokens: 500000, outputTokens: 250000, ms: 1300 },
                  { passed: true, inputTokens: 250000, outputTokens: 125000, ms: 950 } ]
        price = { input: 2, output: 8 }
OUTPUT: { passed: 2, total: 3, cost: 6, averageMs: 1017 }
```

**Explanation:** input 1,000,000 tokens × 2 = 2, output 500,000 × 8 / 1,000,000 = 4, together 6. (800 + 1300 + 950) / 3 = 1016.67 → 1017.

## Example 2

```text
INPUT:  report(runs, price)
        runs  = [{ passed: true, inputTokens: 1000000, outputTokens: 0, ms: 100 }]
        price = { input: 3, output: 15 }
OUTPUT: { passed: 1, total: 1, cost: 3, averageMs: 100 }
```

**Explanation:** 1 million input tokens cost `price.input` = 3; the output price is for output tokens only.

## Example 3

```text
INPUT:  report(runs, price)
        runs  = [ { passed: false, inputTokens: 0, outputTokens: 0, ms: 100 },
                  { passed: true, inputTokens: 0, outputTokens: 0, ms: 101 },
                  { passed: false, inputTokens: 0, outputTokens: 0, ms: 101 } ]
        price = { input: 2, output: 8 }
OUTPUT: { passed: 1, total: 3, cost: 0, averageMs: 101 }
```

**Explanation:** (100 + 101 + 101) / 3 = 100.67 → 101 with `Math.round`.

## Example 4

```text
INPUT:  report(runs, price)
        runs  = [ { passed: true, inputTokens: 0, outputTokens: 0, ms: 10 },
                  { passed: true, inputTokens: 0, outputTokens: 0, ms: 11 } ]
        price = { input: 2, output: 8 }
OUTPUT: { passed: 2, total: 2, cost: 0, averageMs: 11 }
```

**Explanation:** `Math.round(10.5)` is 11.

## Example 5

```text
INPUT:  report(runs, price)
        runs  = [{ passed: false, inputTokens: 1, outputTokens: 0, ms: 5 }]
        price = { input: 2, output: 8 }
OUTPUT: { passed: 0, total: 1, cost: 0.000002, averageMs: 5 }
```

**Explanation:** 1 / 1,000,000 × 2 = 0.000002, not rounded to 0.

## See your logs

Put `console.log` anywhere in `task28.ts`, then run `npm run try:basics:28` (or open `task28.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:basics:28 2`.
