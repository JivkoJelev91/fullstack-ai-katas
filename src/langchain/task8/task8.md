# A State That Adds Up

**Task ID:** LC-008 · **File:** `src/langchain/task8/task8.ts` · **Tests:** `npm run test:langchain:8` · **Try:** F5 or `npm run try:langchain:8`

## REQUIREMENT

Normally a node's value replaces the old one; for a log that every step adds to, use a reducer. The graph `START` → `check` → `answer` → `END` is in the starter. Write the `log` field of `State`: `Annotation<string[]>({ reducer: (old, update) => …, default: () => … })` that adds the new items to the end of the old ones, with default `[]`.

## Example 1

```text
INPUT:  graph.invoke({ question: "Hi" })
OUTPUT: { question: "Hi", log: ["checked: Hi", "answered: Hi"] }
```

**Explanation:** `check` returns `{ log: ["checked: Hi"] }`, `answer` returns `{ log: ["answered: Hi"] }`; both are kept.

## Example 2

```text
INPUT:  graph.invoke({ question: "Hi", log: ["started"] })
OUTPUT: { question: "Hi", log: ["started", "checked: Hi", "answered: Hi"] }
```

## See your logs

Put `console.log` anywhere in `task8.ts`, then run `npm run try:langchain:8` (or open `task8.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:langchain:8 2`.
