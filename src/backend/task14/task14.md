# Stop at the Budget

**Task ID:** BACKEND-014 · **File:** `src/backend/task14/task14.ts` · **Tests:** `npm run test:backend:14` · **Try:** F5 or `npm run try:backend:14` · **Real model:** `npm run try:backend:14 1 real`

## REQUIREMENT

Write `ask(userId, question, llm, spent, budget)`. `spent` is a `Map` user → cents spent (nothing yet for a new user). If the user has spent `budget` or more, throw an `Error` without calling the model. Otherwise call the model, add `costOf(answer)` (ready in the starter) to the user's `spent`, and return the answer.

In every example `budget` = 5 and every call costs 3 cents.

## Example 1

```text
INPUT:  userId = "ann", spent = {} , the model answers "Hello!"
OUTPUT: "Hello!"
```

**Explanation:** 0 < 5, so the model is called; then `spent` has ann → 3.

## Example 2

```text
INPUT:  userId = "ann", spent = { ann → 4 }
OUTPUT: "Hello!"
```

**Explanation:** 4 < 5; after it ann → 7. The check is before the call, so going over is possible.

## Example 3

```text
INPUT:  userId = "ann", spent = { ann → 5 }
OUTPUT: throws an Error
```

**Explanation:** 5 is the budget, so the model is not called.

## See your logs

Put `console.log` anywhere in `task14.ts`, then run `npm run try:backend:14` (or open `task14.ts` and press **F5**). It calls `ask` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:backend:14 2`.

**With a real model:** add `real` at the end: `npm run try:backend:14 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one. A real answer costs more than 3 cents here, because `costOf` counts its real tokens.
