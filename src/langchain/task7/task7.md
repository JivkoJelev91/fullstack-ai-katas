# Wait for a Person

**Task ID:** LC-007 · **File:** `src/langchain/task7/task7.ts` · **Tests:** `npm run test:langchain:7` · **Try:** F5 or `npm run try:langchain:7`

## REQUIREMENT

Before an agent pays, a person must say yes. The person may answer after an hour or a day, so the program can't just wait. LangGraph's `interrupt(question)` stops the graph, saves where it stopped and shows the question. When the answer comes, the node runs **again from its first line**, and this time `interrupt(question)` doesn't stop: it returns the answer.

The graph is ready, with one node. Write that node, `approve(state)`:

- Ask the question `Pay <amount>?`, for example `Pay 120?`.
- The answer is exactly `"yes"` → return `{ result: "paid" }`. Any other answer → return `{ result: "rejected" }`.

Each example runs the graph once with the ready helper in `person.ts`. OUTPUT is the question the person saw and the state at the end.

## Example 1

```text
INPUT:  state = { amount: 120 }
        the person answers "yes"
OUTPUT: { question: "Pay 120?", state: { amount: 120, result: "paid" } }
```

**Explanation:** the graph stops with the question. The person answers "yes", the node runs again and returns `{ result: "paid" }`.

## Example 2

```text
INPUT:  state = { amount: 45 }
        the person answers "no"
OUTPUT: { question: "Pay 45?", state: { amount: 45, result: "rejected" } }
```

**Explanation:** the person doesn't want to pay.

## Example 3

```text
INPUT:  state = { amount: 300 }
        the person answers "maybe later"
OUTPUT: { question: "Pay 300?", state: { amount: 300, result: "rejected" } }
```

**Explanation:** only "yes" is a yes.

## See your logs

Put `console.log` anywhere in `task7.ts`, then run `npm run try:langchain:7` (or open `task7.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. A log before `interrupt` shows two times, because the node runs again from its first line. For another example, add its number: `npm run try:langchain:7 2`.
