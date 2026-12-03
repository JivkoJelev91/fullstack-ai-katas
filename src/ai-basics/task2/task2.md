# Cost by Model

**Task ID:** BASIC-002 · **Level:** 1 · **File:** `src/ai-basics/task2/task2.ts` · **Tests:** `npm run test:basics:2`

Providers charge per token. Input tokens (what you send) and output tokens (what the model writes) have different prices. Prices are in dollars for **1 million** tokens.

## costByModel(calls, prices)

**REQUIREMENT:** Return an object with the total cost of every model that appears in `calls`. Every model in `calls` has a price in `prices`.

**INPUT:**

```
calls:  [ { model: "small", inputTokens: 1000000, outputTokens: 0 },
          { model: "big",   inputTokens: 1000000, outputTokens: 1000000 },
          { model: "small", inputTokens: 1000000, outputTokens: 1000000 } ]
prices: { small: { input: 1, output: 4 }, big: { input: 5, output: 20 } }
```

**OUTPUT:**

```
{ small: 6, big: 25 }
```

**Why:** `small` is 1 from the first call and 1 + 4 from the third call. `big` is 5 + 20.

No calls → `{}`.
