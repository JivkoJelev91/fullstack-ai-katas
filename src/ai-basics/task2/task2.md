# Cost by Model

**Task ID:** BASIC-002 · **File:** `src/ai-basics/task2/task2.ts` · **Tests:** `npm run test:basics:2` · **Try:** F5 or `npm run try:basics:2`

## REQUIREMENT

Write `costByModel(calls, prices)`: return the total cost of every model in `calls`. Prices are for 1 million tokens, so one call costs `inputTokens / 1000000 * input price + outputTokens / 1000000 * output price`. No calls → `{}`. (The model names are real, the prices are made up.)

## Example 1

```text
INPUT:  calls  = [ { model: "claude-haiku-5-5", inputTokens: 2000000, outputTokens: 0 },
                   { model: "claude-opus-5-5",  inputTokens: 3000000, outputTokens: 5000000 },
                   { model: "claude-haiku-5-5", inputTokens: 6000000, outputTokens: 7000000 } ]
        prices = { "claude-haiku-5-5": { input: 1, output: 4 }, "claude-opus-5-5": { input: 5, output: 20 } }
OUTPUT: { "claude-haiku-5-5": 36, "claude-opus-5-5": 115 }
```

**Explanation:** haiku: 2*1 + 0*4 = 2 and 6*1 + 7*4 = 34, together 36. opus: 3*5 + 5*20 = 115.

## Example 2

```text
INPUT:  calls  = [ { model: "claude-haiku-5-5", inputTokens: 500000, outputTokens: 0 } ]
        prices = same as Example 1
OUTPUT: { "claude-haiku-5-5": 0.5 }
```

**Explanation:** 500000 / 1000000 * 1 = 0.5.

## Example 3

```text
INPUT:  calls  = [ { model: "claude-opus-5-5", inputTokens: 0,      outputTokens: 250000 },
                   { model: "claude-opus-5-5", inputTokens: 100000, outputTokens: 0 } ]
        prices = same as Example 1
OUTPUT: { "claude-opus-5-5": 5.5 }
```

**Explanation:** 0.25 * 20 = 5, plus 0.1 * 5 = 0.5.

## Example 4

```text
INPUT:  calls = [], prices = same as Example 1
OUTPUT: {}
```

**Explanation:** no calls, nothing to add up.

## See your logs

Put `console.log` anywhere in `task2.ts`, then run `npm run try:basics:2` (or open `task2.ts` and press **F5**). It calls `costByModel` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:2 2`.
