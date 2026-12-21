# Score by Category

**Task ID:** BASIC-015 · **File:** `src/ai-basics/task15/task15.ts` · **Tests:** `npm run test:basics:15` · **Try:** F5 or `npm run try:basics:15`

## REQUIREMENT

An eval runs a prompt on examples with a known answer and counts. Write `scoreByCategory(results)`: for every category return the percent of correct answers (correct / all in the category × 100). An answer is correct when `actual` equals `expected`. Results of one category can be anywhere in the list. No results → `{}`. Don't round.

## Example 1

```text
INPUT:  results = [ { category: "billing", expected: "refund", actual: "refund" },
                    { category: "billing", expected: "cancel", actual: "refund" },
                    { category: "bug",     expected: "crash",  actual: "crash" } ]
OUTPUT: { billing: 50, bug: 100 }
```

**Explanation:** billing: 1 of 2 correct. bug: 1 of 1.

## Example 2

```text
INPUT:  results = [ a ✓, b ✗, c ✓, c ✗ ]   (category a, b, c; ✓ = actual equals expected)
OUTPUT: { a: 100, b: 0, c: 50 }
```

**Explanation:** a category with no correct answers is `0`, not missing.

## Example 3

```text
INPUT:  results = [ a ✓, a ✗, a ✗ ]
OUTPUT: { a: 33.333333333333336 }
```

**Explanation:** 1 / 3 × 100, not rounded.

## Example 4

```text
INPUT:  results = []
OUTPUT: {}
```

## See your logs

Put `console.log` anywhere in `task15.ts`, then run `npm run try:basics:15` (or open `task15.ts` and press **F5**). It calls `scoreByCategory` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:15 2`.
