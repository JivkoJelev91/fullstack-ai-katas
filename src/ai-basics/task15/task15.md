# Score by Category

**Task ID:** BASIC-015 · **File:** `src/ai-basics/task15/task15.ts` · **Tests:** `npm run test:basics:15` · **Try:** F5 or `npm run try:basics:15`

## REQUIREMENT

An eval runs a prompt on examples with a known answer and counts. Write `scoreByCategory(results)`: for every category return the percent of correct answers (correct / all in the category × 100). An answer is correct when `actual` equals `expected`. Results of one category can be anywhere in the list. Don't round.

## Example 1

```text
INPUT:  results = [ { category: "billing", expected: "refund", actual: "refund" },
                    { category: "billing", expected: "cancel", actual: "refund" },
                    { category: "bug", expected: "crash", actual: "crash" } ]
OUTPUT: { billing: 50, bug: 100 }
```

**Explanation:** billing: 1 of 2 correct = 50. bug: 1 of 1 = 100.

## Example 2

```text
INPUT:  results = [ { category: "a", expected: "yes", actual: "yes" },
                    { category: "b", expected: "yes", actual: "no" },
                    { category: "c", expected: "yes", actual: "yes" },
                    { category: "c", expected: "yes", actual: "no" } ]
OUTPUT: { a: 100, b: 0, c: 50 }
```

**Explanation:** b has no correct answers, so it is `0`, not missing.

## Example 3

```text
INPUT:  results = [ { category: "a", expected: "yes", actual: "yes" },
                    { category: "a", expected: "yes", actual: "no" },
                    { category: "a", expected: "yes", actual: "no" },
                    { category: "a", expected: "yes", actual: "no" },
                    { category: "a", expected: "yes", actual: "no" },
                    { category: "a", expected: "yes", actual: "no" },
                    { category: "a", expected: "yes", actual: "no" },
                    { category: "a", expected: "yes", actual: "no" } ]
OUTPUT: { a: 12.5 }
```

**Explanation:** 1 / 8 × 100 = 12.5, not rounded to 13.

## Example 4

```text
INPUT:  results = [ { category: "bug", expected: "crash", actual: "crash" },
                    { category: "billing", expected: "refund", actual: "refund" },
                    { category: "bug", expected: "crash", actual: "crash" },
                    { category: "bug", expected: "slow", actual: "crash" },
                    { category: "bug", expected: "login", actual: "crash" } ]
OUTPUT: { bug: 50, billing: 100 }
```

**Explanation:** the four `bug` results are not next to each other: 2 of 4 correct = 50.

## See your logs

Put `console.log` anywhere in `task15.ts`, then run `npm run try:basics:15` (or open `task15.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:basics:15 2`.
