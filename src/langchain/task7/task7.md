# Wait for a Person

**Task ID:** LC-007 · **File:** `src/langchain/task7/task7.ts` · **Tests:** `npm run test:langchain:7`

## REQUIREMENT

A graph can stop, wait for a person (even for days) and continue. The graph is done; write the node `approve(state)`: `interrupt(\`Pay ${amount}?\`)` stops the graph and shows the question; when the person answers, the node starts again and `interrupt` returns the answer. `"yes"` → `{ result: "paid" }`, otherwise `{ result: "rejected" }`.

## Example 1

```text
INPUT:  { amount: 120 }, the person answers "yes"
OUTPUT: the graph waits with "Pay 120?", then { amount: 120, result: "paid" }
```

## Example 2

```text
INPUT:  { amount: 120 }, the person answers "no"
OUTPUT: { amount: 120, result: "rejected" }
```
