# Repeat Until It Is Good

**Task ID:** LC-003 · **File:** `src/langchain/task3/task3.ts` · **Tests:** `npm run test:langchain:3` · **Try:** F5 or `npm run try:langchain:3`

## REQUIREMENT

An agent often repeats a step until the result is good enough. In a graph this is an edge that goes back to the same node. It is a **conditional edge**: a function looks at the state and returns the name of the next node, or `END`.

Write `buildGraph()`: return a ready graph with the state `{ number }` and one node, `double`:

- The graph starts with `double`. It makes `number` two times bigger.
- After `double`: if `number` is less than 100, the graph runs `double` again; otherwise it ends.

Each example calls `buildGraph().invoke(state)`.

## Example 1

```text
INPUT:  state = { number: 30 }
OUTPUT: { number: 120 }
```

**Explanation:** 30 → 60, less than 100, so again: 60 → 120. Now it is not less than 100, so the graph ends.

## Example 2

```text
INPUT:  state = { number: 25 }
OUTPUT: { number: 100 }
```

**Explanation:** 25 → 50 → 100. 100 is not less than 100, so the graph ends.

## Example 3

```text
INPUT:  state = { number: 80 }
OUTPUT: { number: 160 }
```

**Explanation:** one time is enough.

## Example 4

```text
INPUT:  state = { number: 100 }
OUTPUT: { number: 200 }
```

**Explanation:** `double` runs before the first check, so it always runs at least once.

## Example 5

```text
INPUT:  state = { number: 1 }
OUTPUT: { number: 128 }
```

**Explanation:** 1 → 2 → 4 → 8 → 16 → 32 → 64 → 128.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:langchain:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:langchain:3 2`.
