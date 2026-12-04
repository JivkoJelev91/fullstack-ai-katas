# Choose the Path

**Task ID:** LC-006 · **Level:** 1 · **File:** `src/langchain/task6/task6.ts` · **Tests:** `npm run test:langchain:6`

A graph can choose the next step. A small refund is paid right away, a big one goes to a person. The graph is done. You write the function that chooses.

## Explanation

Every node has a name. To choose a path, a function looks at the state and returns the **name** of the next node. It doesn't run the node, LangGraph does.

## choosePath(state)

**REQUIREMENT:** Return `"pay"` when `amount` is at most 50, otherwise `"askHuman"`.

| INPUT | OUTPUT of the function | OUTPUT of the graph |
| --- | --- | --- |
| `{ amount: 50 }` | `"pay"` | `{ amount: 50, result: "paid" }` |
| `{ amount: 51 }` | `"askHuman"` | `{ amount: 51, result: "waiting for a person" }` |
