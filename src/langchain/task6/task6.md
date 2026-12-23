# Choose the Path

**Task ID:** LC-006 · **File:** `src/langchain/task6/task6.ts` · **Tests:** `npm run test:langchain:6`

## REQUIREMENT

A small refund is paid at once, a big one goes to a person. The graph is done; write `choosePath(state)`: return the name of the next node, `"pay"` when `amount` is at most 50, otherwise `"askHuman"`. LangGraph runs that node.

## Example 1

```text
INPUT:  state = { amount: 50 }
OUTPUT: "pay"   (the graph returns { amount: 50, result: "paid" })
```

## Example 2

```text
INPUT:  state = { amount: 51 }
OUTPUT: "askHuman"   (the graph returns { amount: 51, result: "waiting for a person" })
```
