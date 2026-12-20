# Repeat Until It Is Good

**Task ID:** LC-003 · **File:** `src/langchain/task3/task3.ts` · **Tests:** `npm run test:langchain:3`

## REQUIREMENT

An edge can go back to the same node: that is how an agent repeats a step. Write `buildGraph()`: one node `double` that doubles `number`; after it, `.addConditionalEdges("double", choose, [...])` goes to `double` again while `number` is less than 100, otherwise to `END`. Start with `.addEdge(START, "double")` and `.compile()`.

## Example 1

```text
INPUT:  { number: 30 }
OUTPUT: { number: 120 }
```

**Explanation:** 60 (< 100, again), 120 (stop).

## Example 2

```text
INPUT:  { number: 80 }
OUTPUT: { number: 160 }
```

**Explanation:** the node runs at least once.
