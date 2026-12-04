# Wait for a Person

**Task ID:** LC-007 · **Level:** 1 · **File:** `src/langchain/task7/task7.ts` · **Tests:** `npm run test:langchain:7`

A graph can stop, wait for a person (even for days), and continue from the same place. The graph is done. You write the node that asks.

## Explanation

`interrupt(question)` stops the graph, and the question is shown to a person. The graph can wait for days.

When the person answers, the node starts again from its beginning. This time `interrupt` doesn't stop, it returns the answer.

## approve(state)

**REQUIREMENT:** Ask `Pay <amount>?`. If the answer is `"yes"`, return `{ result: "paid" }`, otherwise `{ result: "rejected" }`.

**INPUT:** `{ amount: 120 }`

| Step | OUTPUT |
| --- | --- |
| The graph starts | it waits with the question `Pay 120?` |
| The person answers `"yes"` | `{ amount: 120, result: "paid" }` |
| Or the person answers `"no"` | `{ amount: 120, result: "rejected" }` |
