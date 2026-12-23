# A Tool That Can Fail

**Task ID:** MCP-002 · **File:** `src/mcp/task2/task2.ts` · **Tests:** `npm run test:mcp:2` · **Try:** F5 or `npm run try:mcp:2`

## REQUIREMENT

When a tool refuses, the model must see why, so it gets a normal result with `isError: true` (not a thrown error). Write `createServer(stock)`: an MCP server with one tool, `order`, whose input is `{ product: string, count: number }`. `stock` is a `Map` product → how many are left. Check in this order:

1. `stock` has no `product` → text `Unknown product: <product>`, `isError: true`.
2. Fewer than `count` are left → text `Only <left> left`, `isError: true`. The stock doesn't change.
3. Otherwise take `count` from the stock (`stock.set(product, left - count)`) → text `Ordered <count>`.

A result is `{ content: [{ type: "text", text }] }`; a refusal also has `isError: true`.

Each example is a new server with this `stock`, and a list of calls of the tool, one after another on the same server. OUTPUT is the list of results, written as `{ text, isError }` (`isError` is `false` when the result doesn't have it).

## Example 1

```text
INPUT:  stock = { pen → 3 }
        calls = order({ product: "pen", count: 2 }), order({ product: "pen", count: 2 })
OUTPUT: [ { text: "Ordered 2", isError: false }, { text: "Only 1 left", isError: true } ]
```

**Explanation:** the first order takes 2 of 3, so 1 pen is left, and the second order for 2 is refused.

## Example 2

```text
INPUT:  stock = { pen → 3 }
        calls = order({ product: "pen", count: 3 }), order({ product: "pen", count: 1 })
OUTPUT: [ { text: "Ordered 3", isError: false }, { text: "Only 0 left", isError: true } ]
```

**Explanation:** you can order the last 3; then 0 are left.

## Example 3

```text
INPUT:  stock = { pen → 1 }
        calls = order({ product: "car", count: 1 })
OUTPUT: [ { text: "Unknown product: car", isError: true } ]
```

**Explanation:** there is no "car" in `stock`.

## Example 4

```text
INPUT:  stock = { pen → 3 }
        calls = order({ product: "pen", count: 5 }), order({ product: "pen", count: 3 })
OUTPUT: [ { text: "Only 3 left", isError: true }, { text: "Ordered 3", isError: false } ]
```

**Explanation:** the refused order doesn't change the stock, so all 3 can still be ordered.

## See your logs

Put `console.log` anywhere in `task2.ts`, then run `npm run try:mcp:2` (or open `task2.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:mcp:2 2`.
