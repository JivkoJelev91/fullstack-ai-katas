# A State That Adds Up

**Task ID:** LC-008 · **File:** `src/langchain/task8/task8.ts` · **Tests:** `npm run test:langchain:8` · **Try:** F5 or `npm run try:langchain:8`

## REQUIREMENT

Normally, when a node returns a field, the new value replaces the old one. That is wrong for a log, where every step adds a line and nothing may be lost. For such a field you give LangGraph a **reducer**: a function that gets the old value and the value from the node, and returns the new value of the field.

The graph is ready: `check` and then `answer`, and each of them returns one line for `log`. Change only the field `log` of `State`:

- Its reducer returns all old lines, then the lines from the node.
- Its value at the start is `[]`, when `invoke` gets no `log`.

Each example calls `graph.invoke(state)`. Now, before your change, only the last line stays in `log`.

## Example 1

```text
INPUT:  state = { question: "Hi" }
OUTPUT: { question: "Hi", log: ["checked: Hi", "answered: Hi"] }
```

**Explanation:** `check` returns `{ log: ["checked: Hi"] }` and `answer` returns `{ log: ["answered: Hi"] }`; both lines stay.

## Example 2

```text
INPUT:  state = { question: "Where is my order?", log: ["started"] }
OUTPUT: { question: "Where is my order?", log: ["started", "checked: Where is my order?", "answered: Where is my order?"] }
```

**Explanation:** the line that was there at the start stays first.

## Example 3

```text
INPUT:  state = { question: "Bye", log: ["started", "user: Ann"] }
OUTPUT: { question: "Bye", log: ["started", "user: Ann", "checked: Bye", "answered: Bye"] }
```

**Explanation:** `invoke` already gets two lines in `log`. They stay first, and every step adds its line after them.

## See your logs

Put `console.log` in your reducer in `task8.ts`, then run `npm run try:langchain:8` (or open `task8.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:langchain:8 2`.
