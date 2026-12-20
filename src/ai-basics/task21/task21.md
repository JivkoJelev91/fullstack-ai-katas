# Don't Pay Twice

**Task ID:** BASIC-021 · **Level:** 1 · **File:** `src/ai-basics/task21/task21.ts` · **Tests:** `npm run test:basics:21`

Many users ask the same question. Save the answer, and the next time you don't pay for the model.

## cachedAsk(question, cache, llm)

**REQUIREMENT:** `cache` is a `Map`: question → answer.

1. If the answer is in `cache`, return it and don't call the model.
2. Otherwise call the model, save the answer in `cache`, and return it.

Each example is **one** call of `cachedAsk`. What is already in `cache` before the call is part of its INPUT.

### Example 1

```text
INPUT:  question = "How long?", cache = {} (empty), the model answers "5 days"
OUTPUT: "5 days"
```

The answer is not in `cache`, so the model is called (once). Its answer is saved: after the call, `cache` has "How long?" → "5 days".

### Example 2

```text
INPUT:  question = "How long?", cache = { "How long?" → "old" }, the model would answer "new"
OUTPUT: "old"
```

The answer is already in `cache`, so it is returned and the model is not called. This is what happens when the same question comes a second time.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:21`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:21`, your logs are under every test, in the lines that start with `LOG:`.
