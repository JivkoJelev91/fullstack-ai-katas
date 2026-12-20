# A Tool That Can Fail

**Task ID:** MCP-002 · **File:** `src/mcp/task2/task2.ts` · **Tests:** `npm run test:mcp:2`

## REQUIREMENT

When a tool refuses, the model must see why, as a normal result with `isError: true`. Write `createServer(stock)`: one tool `order` with `{ product: string, count: number }`; `stock` is a `Map` product → how many are left. Unknown product → `Unknown product: <product>`, `isError: true`. Not enough → `Only <left> left`, `isError: true`. Enough → `Ordered <count>` and the stock gets smaller.

In every example `stock` starts with `pen` → 3; the examples run one after another.

## Example 1

```text
INPUT:  { product: "pen", count: 2 }
OUTPUT: "Ordered 2"   (pen → 1)
```

## Example 2

```text
INPUT:  { product: "pen", count: 2 }
OUTPUT: "Only 1 left", isError: true   (pen stays 1)
```

## Example 3

```text
INPUT:  { product: "car", count: 1 }
OUTPUT: "Unknown product: car", isError: true
```
