# Cost by Model

**Task ID:** BASIC-002 · **Level:** 1 · **File:** `src/ai-basics/task2/task2.ts` · **Tests:** `npm run test:basics:2`

Every call to a model costs money. `inputTokens` is the text you send, `outputTokens` is the text the model writes. `prices` gives, for every model, the price of 1 million input tokens and of 1 million output tokens.

## costByModel(calls, prices)

**REQUIREMENT:** Return the total cost of every model in `calls`. No calls → `{}`.

The cost of one call is:

```
inputTokens / 1000000 * input price  +  outputTokens / 1000000 * output price
```

1000000 is always the same: prices are for 1 million tokens.

**INPUT:**

```
calls:  [ { model: "claude-haiku-5-5", inputTokens: 2000000, outputTokens: 0 },
          { model: "claude-opus-5-5",   inputTokens: 3000000, outputTokens: 5000000 },
          { model: "claude-haiku-5-5", inputTokens: 6000000, outputTokens: 7000000 } ]
prices: { "claude-haiku-5-5": { input: 1, output: 4 }, "claude-opus-5-5": { input: 5, output: 20 } }
```

The model names are real Claude models, but the prices are made up so the sums stay simple. The real prices are on the provider's price list.

**OUTPUT:**

```
{ "claude-haiku-5-5": 36, "claude-opus-5-5": 115 }
```

**Why:**

| Call | Cost |
| --- | --- |
| 1, `claude-haiku-5-5` | 2000000 / 1000000 * 1 + 0 / 1000000 * 4 = **2** |
| 2, `claude-opus-5-5` | 3000000 / 1000000 * 5 + 5000000 / 1000000 * 20 = **115** |
| 3, `claude-haiku-5-5` | 6000000 / 1000000 * 1 + 7000000 / 1000000 * 4 = **34** |

`claude-haiku-5-5` = 2 + 34 = 36, `claude-opus-5-5` = 115.

**Less than 1 million tokens:**

| calls | OUTPUT |
| --- | --- |
| `claude-haiku-5-5`: input 500000, output 0 | `{ "claude-haiku-5-5": 0.5 }` (500000 / 1000000 * 1) |
| `claude-opus-5-5`: input 0, output 250000, and `claude-opus-5-5`: input 100000, output 0 | `{ "claude-opus-5-5": 5.5 }` (5 + 0.5) |

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:2`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:2`, your logs are under every test, in the lines that start with `LOG:`.
