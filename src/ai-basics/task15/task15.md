# Score by Category

**Task ID:** BASIC-015 · **Level:** 1 · **File:** `src/ai-basics/task15/task15.ts` · **Tests:** `npm run test:basics:15`

How do you know your prompt is good? You run it on many examples with a known correct answer and count. This is called an eval.

## scoreByCategory(results)

**REQUIREMENT:** For every category, return the percent of correct answers: correct answers in the category / all answers in the category × 100. An answer is correct when `actual` is equal to `expected`. The results of one category can be anywhere in the list, not only next to each other.

**INPUT:**

```
[ { category: "billing", expected: "refund", actual: "refund" },
  { category: "billing", expected: "cancel", actual: "refund" },
  { category: "bug",     expected: "crash",  actual: "crash" } ]
```

**OUTPUT:**

```
{ billing: 50, bug: 100 }
```

**Why:** 1 of 2 `billing` answers is correct, and 1 of 1 `bug` answers is correct.

No results → `{}`. Don't round: 1 correct of 3 → `33.333...`.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:15`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:15`, your logs are under every test, in the lines that start with `LOG:`.
