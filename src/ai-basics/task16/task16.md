# What Got Worse

**Task ID:** BASIC-016 · **File:** `src/ai-basics/task16/task16.ts` · **Tests:** `npm run test:basics:16` · **Try:** F5 or `npm run try:basics:16`

## REQUIREMENT

You changed the prompt; some examples that worked may now be broken (regressions). Write `findRegressions(before, after)`: return the ids that passed in `before` and don't pass in `after`, in the order of `after`. The arrays can be in different orders. An id that is only in one of them is not a regression.

## Example 1

```text
INPUT:  before = [ { id: "e1", passed: true }, { id: "e2", passed: true }, { id: "e3", passed: false } ]
        after  = [ { id: "e3", passed: true }, { id: "e2", passed: false }, { id: "e1", passed: true }, { id: "e4", passed: false } ]
OUTPUT: ["e2"]
```

**Explanation:** e1 still passes, e2 broke, e3 is fixed, e4 is new.

## Example 2

```text
INPUT:  before = [ a ✓, b ✓, c ✓ ], after = [ a ✗, b ✗, c ✗ ]
OUTPUT: ["a", "b", "c"]
```

## Example 3

```text
INPUT:  before = [], after = [ a ✗ ]
OUTPUT: []
```

**Explanation:** `a` is new, it never passed before.

## See your logs

Put `console.log` anywhere in `task16.ts`, then run `npm run try:basics:16` (or open `task16.ts` and press **F5**). It calls `findRegressions` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:16 2`.
