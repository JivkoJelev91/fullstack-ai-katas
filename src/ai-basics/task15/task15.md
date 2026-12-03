# Score by Category

**Task ID:** BASIC-015 · **Level:** 1 · **File:** `src/ai-basics/task15/task15.ts` · **Tests:** `npm run test:basics:15`

How do you know your prompt is good? You run it on many examples with a known correct answer and count. This is called an eval.

## scoreByCategory(results)

**REQUIREMENT:** For every category, return the percent of correct answers. An answer is correct when `actual` is equal to `expected`.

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

No results → `{}`. Don't round.
