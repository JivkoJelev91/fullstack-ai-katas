# A State That Adds Up

**Task ID:** LC-008 · **Level:** 1 · **File:** `src/langchain/task8/task8.ts` · **Tests:** `npm run test:langchain:8`

In LC-005 every node returned a new `text`, and the new value **replaced** the old one. That is right for a text, but not for a list that every step adds to, like the messages of a chat or a log of what happened. If `check` returns `{ log: ["checked"] }` and then `answer` returns `{ log: ["answered"] }`, only `["answered"]` is left.

## Explanation

A field of the state can have a **reducer**: a function that decides how the old value and the new value become one.

```
Annotation<string[]>({ reducer: (old, update) => ..., default: () => ... })
```

- `reducer(old, update)` gets the value so far and what a node returned, and returns the new value.
- `default()` gives the value before anything was written.

This is how the built-in `MessagesAnnotation` of LangGraph keeps a whole chat.

The graph is already built in the starter: `START` → `check` → `answer` → `END`. You only write the `log` field of `State`.

## State.log

**REQUIREMENT:** Give `log` a reducer that **adds** the new items to the end of the old ones, in order, and a default of `[]`. `question` stays a normal field.

**INPUT:** `graph.invoke({ question: "Hi" })`

| Node | Returns | `log` after it |
| --- | --- | --- |
| (start) | | `[]` |
| `check` | `{ log: ["checked: Hi"] }` | `["checked: Hi"]` |
| `answer` | `{ log: ["answered: Hi"] }` | `["checked: Hi", "answered: Hi"]` |

**OUTPUT:** `{ question: "Hi", log: ["checked: Hi", "answered: Hi"] }`

With a log at the start, `graph.invoke({ question: "Hi", log: ["started"] })` → `log: ["started", "checked: Hi", "answered: Hi"]`.

## See your logs

Put `console.log(...)` anywhere in your code and run `npm run try:langchain:8`. It runs the graph with the example above, without the tests, and prints your logs, `OUTPUT` (what it returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:langchain:8`, your logs are under every test, in the lines that start with `LOG:`.
