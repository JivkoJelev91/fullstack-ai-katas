# A Tool That Can Fail

**Task ID:** MCP-002 · **Level:** 1 · **File:** `src/mcp/task2/task2.ts` · **Tests:** `npm run test:mcp:2`

A tool changes data, and sometimes it must refuse. The model has to see **why**, so it can fix its request. In MCP, this is a normal result with `isError: true`.

## createServer(stock)

**REQUIREMENT:** Return an MCP server with one tool named `order`. It takes `{ product: string, count: number }`. `stock` is a `Map`: product → how many are left.

| Situation | `text` | `isError` |
| --- | --- | --- |
| The product doesn't exist | `Unknown product: <product>` | `true` |
| There are not enough | `Only <left> left` | `true` |
| There are enough | `Ordered <count>`, and the stock gets smaller | not set |

**Example:** `stock` has `pen` → `3`

| Tool call | Result | `pen` after it |
| --- | --- | --- |
| `{ product: "pen", count: 2 }` | `Ordered 2` | 1 |
| `{ product: "pen", count: 2 }` | `Only 1 left`, `isError: true` | 1 |
| `{ product: "car", count: 1 }` | `Unknown product: car`, `isError: true` | 1 |
