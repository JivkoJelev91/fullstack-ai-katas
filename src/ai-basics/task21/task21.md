# Don't Pay Twice

**Task ID:** BASIC-021 · **File:** `src/ai-basics/task21/task21.ts` · **Tests:** `npm run test:basics:21` · **Try:** F5 or `npm run try:basics:21` · **Real model:** `npm run try:basics:21 1 real`

## REQUIREMENT

Many users ask the same question; save the answer so you don't pay twice. Write `cachedAsk(question, cache, llm)`: `cache` is a `Map` question → answer (in the examples written as `{ question: answer }`).

- The question is in `cache` → return its answer without calling the model.
- Otherwise call the model once with one user message, the question itself (as in the starter), save `question → its answer` in `cache`, and return the answer.

In the examples (`play.ts`) the questions are asked one after another with the same `cache`. The model answers from a table, but only when it gets exactly one user message with the question, and it adds which call it was: `"5 days (call 1)"`. OUTPUT is what every call of `cachedAsk` returned, in order.

## Example 1

```text
THE MODEL answers:
  "How long?" gets "5 days"

INPUT:  cache = { "Where are you?": "Sofia" }, questions = ["How long?", "How long?"]
OUTPUT: ["5 days (call 1)", "5 days (call 1)"]
```

**Explanation:** the first time the answer is not in `cache`, so the model is called and the answer is saved. The second time it comes from `cache`, so it is still the answer of call 1.

## Example 2

```text
THE MODEL answers:
  "How long?" gets "new"

INPUT:  cache = { "How long?": "old" }, questions = ["How long?"]
OUTPUT: ["old"]
```

**Explanation:** already in `cache`, so the model is not called.

## Example 3

```text
THE MODEL answers:
  "How long?" gets "5 days"
  "How much?" gets "10 euro"

INPUT:  cache = { "Where are you?": "Sofia" }, questions = ["How long?", "How much?", "How long?"]
OUTPUT: ["5 days (call 1)", "10 euro (call 2)", "5 days (call 1)"]
```

**Explanation:** another question is not in `cache`, so it needs its own call.

## Example 4

```text
THE MODEL answers:
  "a?" gets "A"
  "b?" gets "B"

INPUT:  cache = { "c?": "C" }, questions = ["a?", "b?", "c?", "a?", "b?"]
OUTPUT: ["A (call 1)", "B (call 2)", "C", "A (call 1)", "B (call 2)"]
```

**Explanation:** `c?` was in `cache` from the start; `a?` and `b?` are saved after their first call.

## See your logs

Put `console.log` anywhere in `task21.ts`, then run `npm run try:basics:21` (or open `task21.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:basics:21 2`.

**With a real model:** add `real` at the end: `npm run try:basics:21 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
