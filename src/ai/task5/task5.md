# Ask Another Model

**Task ID:** AI-005 · **Level:** 1 · **File:** `src/ai/task5/task5.ts` · **Tests:** `npm run test:ai:5`

When one model is down, another one can answer.

## askAny(question, models)

**REQUIREMENT:**

1. Ask the first model. If it answers, return the answer.
2. If it throws, ask the next one, and so on.
3. If all of them throw, throw the error of the last one.

| INPUT: what the models do | OUTPUT |
| --- | --- |
| the first answers `"Hi"` | `"Hi"`, the second is not asked |
| the first throws, the second answers `"Hello"` | `"Hello"` |
| the first throws `Error("A")`, the second throws `Error("B")` | throws `Error("B")` |
