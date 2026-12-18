# Cost and Speed in the Report

**Task ID:** BASIC-028 · **Level:** 1 · **File:** `src/ai-basics/task28/task28.ts` · **Tests:** `npm run test:basics:28`

An eval that says only "2 of 3 passed" hides half of the story. A new prompt can pass more questions but cost twice as much, or be so slow that users leave. So the eval report shows **how many passed, what it cost and how long it took**, next to each other.

## report(runs, price)

Every run is one question of the eval: `passed` (was the answer right), the tokens it used and `ms` (how long it took). `price` is in dollars for **1 million** tokens, like in BASIC-002 (the constant is in the starter).

**REQUIREMENT:** Return `{ passed, total, cost, averageMs }`:

- `passed` = how many runs have `passed: true`, `total` = how many runs there are.
- `cost` = the cost of all runs: `inputTokens / 1000000 * price.input + outputTokens / 1000000 * price.output` for every run, added together. Don't round it.
- `averageMs` = the average of `ms`, rounded to a whole number with `Math.round`.

No runs → `{ passed: 0, total: 0, cost: 0, averageMs: 0 }`.

**INPUT:**

```
runs:  [ { passed: true,  inputTokens: 2000, outputTokens: 500,  ms: 800 },
         { passed: false, inputTokens: 3000, outputTokens: 1500, ms: 1300 },
         { passed: true,  inputTokens: 1000, outputTokens: 1000, ms: 950 } ]
price: { input: 3, output: 15 }
```

**OUTPUT:** `{ passed: 2, total: 3, cost: 0.063, averageMs: 1017 }`

**Why:**

| | Sum | Cost |
| --- | --- | --- |
| input | 2000 + 3000 + 1000 = 6000 tokens | 6000 / 1000000 * 3 = 0.018 |
| output | 500 + 1500 + 1000 = 3000 tokens | 3000 / 1000000 * 15 = 0.045 |

`cost` = 0.018 + 0.045 = 0.063. `averageMs` = (800 + 1300 + 950) / 3 = 1016.67 → 1017.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:28`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:28`, your logs are under every test, in the lines that start with `LOG:`.
