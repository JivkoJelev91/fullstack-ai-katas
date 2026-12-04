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

| INPUT | OUTPUT |
| --- | --- |
| the same question 2 times at once | both get the answer, `ask` is called 1 time |
| the same question again, later | `ask` is called again |
