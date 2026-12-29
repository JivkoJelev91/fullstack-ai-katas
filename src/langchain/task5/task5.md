# Two Steps in a Graph

**Task ID:** LC-005 · **File:** `src/langchain/task5/task5.ts` · **Tests:** `npm run test:langchain:5` · **Try:** F5 or `npm run try:langchain:5`

## REQUIREMENT

In LangGraph you write the work of an agent as a graph. A **node** is one step, an **edge** says which step comes next, and all steps share one object, the **state**. A node gets the state and returns only the fields that change.

Write `buildGraph()`: return a ready graph with the state `{ text }` and two nodes:

1. `clean`: removes the spaces at both ends of `text`.
2. `shout`: makes `text` upper case and adds `!` at the end.

The graph starts with `clean`, then goes to `shout`, then ends. Each example calls `buildGraph().invoke(state)`; it returns the state after the last step.

## Example 1

```text
INPUT:  state = { text: "  hello " }
OUTPUT: { text: "HELLO!" }
```

**Explanation:** `clean` returns `{ text: "hello" }`, then `shout` gets it and returns `{ text: "HELLO!" }`.

## Example 2

```text
INPUT:  state = { text: "   Good day   " }
OUTPUT: { text: "GOOD DAY!" }
```

**Explanation:** only the spaces at the ends are removed, not the one in the middle.

## Example 3

```text
INPUT:  state = { text: "ok" }
OUTPUT: { text: "OK!" }
```

**Explanation:** there are no spaces to remove, so only the second step changes the text.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:langchain:5` (or open `task5.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:langchain:5 2`.
