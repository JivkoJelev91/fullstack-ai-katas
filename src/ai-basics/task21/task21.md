# Don't Pay Twice

**Task ID:** BASIC-021 · **File:** `src/ai-basics/task21/task21.ts` · **Tests:** `npm run test:basics:21` · **Try:** F5 or `npm run try:basics:21` · **Real model:** `npm run try:basics:21 1 real`

## REQUIREMENT

Many users ask the same question; save the answer so you don't pay twice. Write `cachedAsk(question, cache, llm)`: `cache` is a `Map` question → answer.

- The question is in `cache` → return its answer without calling the model.
- Otherwise call the model once with one user message, the question itself (as in the starter), save `question → its answer` in `cache`, and return the answer.

In the examples (`play.ts`) the questions are asked one after another with the same `cache`, which starts with the given entries. The model answers from a table, but only when it gets exactly one user message with the question. OUTPUT is the answer to every question, every question the model got (`modelGot`), and the cache at the end as `[question, answer]` pairs.

## Example 1

```text
INPUT:  cache     = empty
        questions = ["How long?", "How long?"]
        model     = { "How long?" → "5 days" }
OUTPUT: { answers: ["5 days", "5 days"],
          modelGot: ["How long?"],
          cacheAtTheEnd: [ ["How long?", "5 days"] ] }
```

**Explanation:** the first time the answer is not in `cache`, so the model is called and the answer is saved. The second time it comes from `cache`.

## Example 2

```text
INPUT:  cache     = { "How long?" → "old" }
        questions = ["How long?"]
        model     = { "How long?" → "new" }
OUTPUT: { answers: ["old"],
          modelGot: [],
          cacheAtTheEnd: [ ["How long?", "old"] ] }
```

**Explanation:** already in `cache`, so the model is not called.

## Example 3

```text
INPUT:  cache     = empty
        questions = ["How long?", "How much?"]
        model     = { "How long?" → "5 days", "How much?" → "10 euro" }
OUTPUT: { answers: ["5 days", "10 euro"],
          modelGot: ["How long?", "How much?"],
          cacheAtTheEnd: [ ["How long?", "5 days"], ["How much?", "10 euro"] ] }
```

**Explanation:** another question is not in `cache`, so it needs its own call.

## Example 4

```text
INPUT:  cache     = empty
        questions = ["a?", "b?", "a?", "b?"]
        model     = { "a?" → "A", "b?" → "B" }
OUTPUT: { answers: ["A", "B", "A", "B"],
          modelGot: ["a?", "b?"],
          cacheAtTheEnd: [ ["a?", "A"], ["b?", "B"] ] }
```

## See your logs

Put `console.log` anywhere in `task21.ts`, then run `npm run try:basics:21` (or open `task21.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:basics:21 2`.

**With a real model:** add `real` at the end: `npm run try:basics:21 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
