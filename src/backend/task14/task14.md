# Stop at the Budget

**Task ID:** BACKEND-014 · **File:** `src/backend/task14/task14.ts` · **Tests:** `npm run test:backend:14` · **Try:** F5 or `npm run try:backend:14` · **Real model:** `npm run try:backend:14 1 real`

## REQUIREMENT

Write `ask(userId, question, llm, spent, budget)`. `spent` is a `Map` user → cents the user has spent so far. The server keeps it between questions, so the next call of `ask` gets the same `spent`, with what the last call saved in it. A user who is not in `spent` has spent 0.

- If the user has spent `budget` or more, throw an `Error` without calling the model.
- Otherwise call the model, save in `spent` the user's new total = what they had spent + `costOf(answer)` (ready in the starter), and return the model's text.

In the examples the fake model answers `"Hello!"` and every answer costs 3 cents (`costOf` = 1 input + 2 output tokens).

## Example 1

```text
INPUT:  userId = "ann", question = "Hi", llm = answers "Hello!", spent = { ann → 1 }, budget = 5
OUTPUT: "Hello!"
```

**Explanation:** ann has already spent 1 cent before this call: that is what `spent` holds when `ask` is called. 1 < 5, so the model is called, and `spent` becomes { ann → 1 + 3 = 4 }.

## Example 2

```text
INPUT:  userId = "ann", question = "Hi", llm = answers "Hello!", spent = { ann → 4 }, budget = 5
OUTPUT: "Hello!"
```

**Explanation:** 4 < 5, so the model is called, and `spent` becomes { ann → 7 }. The check is before the call, because the price is known only after the answer, so the total can go over the budget.

## Example 3

```text
INPUT:  userId = "ann", question = "Hi", llm = answers "Hello!", spent = { ann → 5 }, budget = 5
OUTPUT: throws Error
```

**Explanation:** ann has spent exactly the budget, so the model is not called and `spent` stays { ann → 5 }.

## Example 4

```text
INPUT:  ask is called 3 times with the same spent:
        userId = "ann", question = "Hi", llm = answers "Hello!", spent = { ann → 1 }, budget = 5
OUTPUT: 1st call "Hello!", 2nd call "Hello!", 3rd call throws Error
```

**Explanation:** this is how the server uses `ask`: the same `spent` for every question. The 1st call starts at 1 and saves 4. The 2nd starts at 4 (4 < 5) and saves 7. The 3rd starts at 7, which is more than 5, so it throws. If the 1st call saved a wrong total, the 2nd call would give a different OUTPUT.

## Example 5

```text
INPUT:  userId = "bob", question = "Hi", llm = answers "Hello!", spent = { ann → 5 }, budget = 5
OUTPUT: "Hello!"
```

**Explanation:** bob is not in `spent`, so he has spent 0. ann's 5 cents are not his: every user has his own total. After the call `spent` is { ann → 5, bob → 3 }.

## See your logs

Put `console.log` anywhere in `task14.ts`, then run `npm run try:backend:14` (or open `task14.ts` and press **F5**). It runs Example 1 and shows only your `console.log`. For another example, add its number: `npm run try:backend:14 4`. When an example calls `ask` several times, every call is shown under `--- call N ---`.

**When a test fails:** every test name starts with its number (`4. Example 4: ...`). `npm run test:backend:14 4` runs only test 4 and shows every call (INPUT → OUTPUT) and your `console.log`. `npm run try:backend:14 4` runs the same calls without the tests; for F5 with breakpoints, change the number after `tryExample` in `try.ts` to 4.

**With a real model:** add `real` at the end: `npm run try:backend:14 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one. A real answer costs more than 3 cents here, because `costOf` counts its real tokens.
