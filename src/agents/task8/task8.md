# One Subagent Fails

**Task ID:** AGENT-008 · **File:** `src/agents/task8/task8.ts` · **Tests:** `npm run test:agents:8` · **Try:** F5 or `npm run try:agents:8` · **Real model:** `npm run try:agents:8 1 real`

## REQUIREMENT

In AGENT-007 the main agent gives every task to a **subagent**. A subagent can fail: a page is down, the model gives an error. One failure must not lose the work of the others. The main agent must also know about it, so it can tell the person what is missing.

Write `askSubagents(tasks, llm)`. It returns one report for every task, in the order of `tasks`:

- the subagent answers → `{ task, answer: <its answer> }`;
- it throws → `{ task, answer: "failed: <the error's message>" }`, and the other tasks still get their answers.

## What you get

- `tasks`: the parts of the work, one for each subagent.
- `llm`: the model. You don't use `complete` yourself: `askSubagent` calls it for you.

Ready in the starter: `await askSubagent(llm, task)` asks the model for one task and gives the text of its answer, or throws.

## Example 1

```text
THE MODEL answers:
  "Find a flight" gets "Friday 18:00, 90 euro"
  "Find a hotel" gets "Hotel Roma, 80 euro"

INPUT:  tasks = ["Find a flight", "Find a hotel"]
OUTPUT: [ { task: "Find a flight", answer: "Friday 18:00, 90 euro" },
          { task: "Find a hotel", answer: "Hotel Roma, 80 euro" } ]
```

**Explanation:** both subagents answer, so there are two reports with their answers.

## Example 2

```text
THE MODEL answers:
  "Find a flight" gets "Friday 18:00, 90 euro"
  "Find a museum" throws Error("no internet")
  "Find a hotel" gets "Hotel Roma, 80 euro"

INPUT:  tasks = ["Find a flight", "Find a museum", "Find a hotel"]
OUTPUT: [ { task: "Find a flight", answer: "Friday 18:00, 90 euro" },
          { task: "Find a museum", answer: "failed: no internet" },
          { task: "Find a hotel", answer: "Hotel Roma, 80 euro" } ]
```

**Explanation:** the subagent for the museum fails, and its report says why. The hotel is still searched.

## Example 3

```text
THE MODEL answers:
  "Find a museum" throws Error("no internet")
  "Find a slow train" gets "Train at 9:00", after 50 ms

INPUT:  tasks = ["Find a museum", "Find a slow train"]
OUTPUT: [ { task: "Find a museum", answer: "failed: no internet" },
          { task: "Find a slow train", answer: "Train at 9:00" } ]
```

**Explanation:** the first one fails at once, but the answer of the slow train is still waited for.

## Example 4

```text
THE MODEL answers:
  "Find a museum" throws Error("no internet")
  "Find a parking" throws Error("page not found")

INPUT:  tasks = ["Find a museum", "Find a parking"]
OUTPUT: [ { task: "Find a museum", answer: "failed: no internet" },
          { task: "Find a parking", answer: "failed: page not found" } ]
```

**Explanation:** every failed subagent has its own report with its own error. `askSubagents` still doesn't throw.

## See your logs

Put `console.log` anywhere in `task8.ts`, then run `npm run try:agents:8` (or open `task8.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:agents:8 2`.

**With a real model:** add `real` at the end: `npm run try:agents:8 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
