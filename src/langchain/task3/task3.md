# Repeat Until It Is Good

**Task ID:** LC-003 · **Level:** 2 · **File:** `src/langchain/task3/task3.ts` · **Tests:** `npm run test:langchain:3`

An edge can go **back** to the same node. This is how an agent repeats a step until the result is good.

## Explanation

| What | What it does |
| --- | --- |
| `.addNode(name, function)` | a step. The function gets the state and returns what changes |
| `.addEdge(from, to)` | what comes next. The graph begins at `START` |
| `.addConditionalEdges(from, choose, [names])` | `choose` gets the state and returns the next step. It can be the same step again, or `END` |
| `.compile()` | the graph is ready |

## buildGraph()

**REQUIREMENT:** Return a graph with one node, `double`. It doubles `number`. While `number` is less than 100, it runs again.

| INPUT | OUTPUT | Why |
| --- | --- | --- |
| `{ number: 30 }` | `{ number: 120 }` | 60, 120 |
| `{ number: 80 }` | `{ number: 160 }` | 160 |
