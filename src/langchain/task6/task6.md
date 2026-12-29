# Choose the Path

**Task ID:** LC-006 · **File:** `src/langchain/task6/task6.ts` · **Tests:** `npm run test:langchain:6` · **Try:** F5 or `npm run try:langchain:6`

## REQUIREMENT

An agent may pay back a small amount alone, but a person must look at a big one. In LangGraph a **conditional edge** is a function that looks at the state and returns the name of the next node. LangGraph then runs that node.

The graph is ready in the starter: from `START` it asks your function where to go, to the node `pay` or to the node `askHuman`. Write `choosePath(state)`:

- `amount` is at most 50 → the next node is `"pay"`.
- `amount` is more than 50 → the next node is `"askHuman"`.

## Example 1

```text
INPUT:  state = { amount: 20 }
OUTPUT: "pay"
```

**Explanation:** 20 is less than 50, so the graph runs the node `pay`.

## Example 2

```text
INPUT:  state = { amount: 50 }
OUTPUT: "pay"
```

**Explanation:** exactly 50 is still at most 50.

## Example 3

```text
INPUT:  state = { amount: 50.5 }
OUTPUT: "askHuman"
```

**Explanation:** 50.5 is more than 50, so the graph runs the node `askHuman`.

## Example 4

```text
INPUT:  state = { amount: 900 }
OUTPUT: "askHuman"
```

**Explanation:** 900 is more than 50, so a person must look at it.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:langchain:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:langchain:6 2`.
