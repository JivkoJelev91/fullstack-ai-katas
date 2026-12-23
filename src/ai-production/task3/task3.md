# The Same Question at Once

**Task ID:** AIOPS-003 · **File:** `src/ai-production/task3/task3.ts` · **Tests:** `npm run test:aiops:3`

## REQUIREMENT

A hundred users ask the same question in the same second; they can all wait for one call. Write `askOnce(question, running, ask)`: `running` is a `Map` question → the promise of its answer. Question already in `running` → wait for that promise and return its answer. Otherwise call `ask(question)`, put the promise in `running`, and when it is ready remove the question and return the answer.

## Example 1

```text
INPUT:  question = "a", running = empty, ask = answers "answer to a"
OUTPUT: "answer to a"
```

**Explanation:** `ask("a")` is called once; while it runs `running` has "a"; then "a" is removed.

## Example 2

```text
INPUT:  question = "a", running = { "a" → a promise that gives "ready" }, ask = would answer "answer to a"
OUTPUT: "ready"
```

**Explanation:** someone asked a moment ago, so `ask` is not called; this call waits for the same promise.
