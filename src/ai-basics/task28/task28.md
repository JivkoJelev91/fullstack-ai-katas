# Cost and Speed in the Report

**Task ID:** BASIC-028 · **File:** `src/ai-basics/task28/task28.ts` · **Tests:** `npm run test:basics:28` · **Try:** F5 or `npm run try:basics:28`

## REQUIREMENT

An eval report shows how many passed, what it cost and how long it took. Write `report(runs, price)`: return `{ passed, total, cost, averageMs }`. `passed` = runs with `passed: true`, `total` = all runs, `cost` = for every run `inputTokens / 1000000 * price.input + outputTokens / 1000000 * price.output`, added (not rounded), `averageMs` = average `ms` with `Math.round`. No runs → all zeros.

## Example 1

```text
INPUT:  runs  = [ { passed: true,  inputTokens: 2000, outputTokens: 500,  ms: 800 },
                  { passed: false, inputTokens: 3000, outputTokens: 1500, ms: 1300 },
                  { passed: true,  inputTokens: 1000, outputTokens: 1000, ms: 950 } ]
        price = { input: 3, output: 15 }
OUTPUT: { passed: 2, total: 3, cost: 0.063, averageMs: 1017 }
```

**Explanation:** input 6000 tokens → 0.018, output 3000 → 0.045, together 0.063. (800 + 1300 + 950) / 3 = 1016.67 → 1017.

## Example 2

```text
INPUT:  runs = [], price = { input: 3, output: 15 }
OUTPUT: { passed: 0, total: 0, cost: 0, averageMs: 0 }
```

## See your logs

Put `console.log` anywhere in `task28.ts`, then run `npm run try:basics:28` (or open `task28.ts` and press **F5**). It calls `report` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:28 2`.
