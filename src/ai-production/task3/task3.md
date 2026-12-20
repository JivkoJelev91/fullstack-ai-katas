# The Same Question at Once

**Task ID:** AIOPS-003 · **Level:** 2 · **File:** `src/ai-production/task3/task3.ts` · **Tests:** `npm run test:aiops:3`

A hundred users ask the same question in the same second. The cache is still empty, so you would pay a hundred times. They can all wait for one call.

## Explanation

A promise can be kept in a `Map` before it is ready. Everybody who waits for the same promise gets the same answer, and the work is done once.

## askOnce(question, running, ask)

**REQUIREMENT:** `running` is a `Map`: question → the promise of its answer.

1. If the question is already in `running`, wait for that promise and return its answer.
2. Otherwise call `ask(question)` and put the promise in `running`.
3. When the answer is ready, remove the question from `running` and return the answer.

Each example is **one** call of `askOnce`. What is in `running` before the call is part of its INPUT.

### Example 1

```text
INPUT:  question = "a", running = {} (empty), ask answers "answer to a"
OUTPUT: "answer to a"
```

"a" is not in `running`, so `ask("a")` is called (once) and its promise is put in `running`. While it runs, `running` has "a"; when the answer is ready, "a" is removed, and `running` is empty again.

### Example 2

```text
INPUT:  question = "a", running = { "a" → a promise that gives "ready" }
OUTPUT: "ready"
```

"a" is already in `running`: someone asked it a moment ago and is still waiting. So `ask` is not called; this call waits for the same promise. That is how 100 users asking at the same moment make only one call.
