# Don't Pay Twice

**Task ID:** BASIC-021 · **File:** `src/ai-basics/task21/task21.ts` · **Tests:** `npm run test:basics:21` · **Try:** F5 or `npm run try:basics:21` · **Real model:** `npm run try:basics:21 1 real`

## REQUIREMENT

Many users ask the same question; save the answer so you don't pay twice. Write `cachedAsk(question, cache, llm)`: `cache` is a `Map` question → answer. If the answer is in `cache`, return it without calling the model. Otherwise call the model, save its answer in `cache`, and return it.

## Example 1

```text
INPUT:  question = "How long?", cache = empty, the model answers "5 days"
OUTPUT: "5 days"
```

**Explanation:** not in `cache`, so the model is called and "How long?" → "5 days" is saved.

## Example 2

```text
INPUT:  question = "How long?", cache = { "How long?" → "old" }, the model would answer "new"
OUTPUT: "old"
```

**Explanation:** already in `cache`, so the model is not called.

## See your logs

Put `console.log` anywhere in `task21.ts`, then run `npm run try:basics:21` (or open `task21.ts` and press **F5**). It calls `cachedAsk` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:21 2`.

**With a real model:** add `real` at the end: `npm run try:basics:21 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
