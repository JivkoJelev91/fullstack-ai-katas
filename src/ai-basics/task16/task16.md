# What Got Worse

**Task ID:** BASIC-016 · **File:** `src/ai-basics/task16/task16.ts` · **Tests:** `npm run test:basics:16` · **Try:** F5 or `npm run try:basics:16`

## REQUIREMENT

You changed the prompt; some examples that worked may now be broken (regressions). Write `findRegressions(before, after)`: return the ids that passed in `before` and don't pass in `after`, in the order of `after`. The arrays can be in different orders. An id that is only in one of them is not a regression.

## Example 1

```text
INPUT:  findRegressions(before, after)
        before = [ { id: "e1", passed: true },
                   { id: "e2", passed: true },
                   { id: "e3", passed: false } ]
        after  = [ { id: "e3", passed: true },
                   { id: "e2", passed: false },
                   { id: "e1", passed: true },
                   { id: "e4", passed: false } ]
OUTPUT: ["e2"]
```

**Explanation:** e1 still passes, e2 broke, e3 is fixed, e4 is new.

## Example 2

```text
INPUT:  findRegressions(before, after)
        before = [{ id: "a", passed: true }, { id: "b", passed: true }]
        after  = [{ id: "b", passed: false }, { id: "a", passed: false }]
OUTPUT: ["b", "a"]
```

**Explanation:** both broke; `b` is first in `after`.

## Example 3

```text
INPUT:  findRegressions(before, after)
        before = [{ id: "a", passed: true }, { id: "b", passed: true }, { id: "c", passed: true }]
        after  = [ { id: "a", passed: false },
                   { id: "b", passed: false },
                   { id: "c", passed: false } ]
OUTPUT: ["a", "b", "c"]
```

**Explanation:** all three passed before and none passes now, so all three got worse.

## Example 4

```text
INPUT:  findRegressions(before, after)
        before = [{ id: "a", passed: true }]
        after  = [{ id: "a", passed: true }, { id: "b", passed: false }]
OUTPUT: []
```

**Explanation:** `b` is new: it never passed before, so it is not a regression.

## Example 5

```text
INPUT:  findRegressions(before, after)
        before = [{ id: "a", passed: false }]
        after  = [{ id: "a", passed: false }]
OUTPUT: []
```

**Explanation:** `a` didn't pass before, so it didn't get worse.

## Example 6

```text
INPUT:  findRegressions(before, after)
        before = [{ id: "a", passed: true }, { id: "b", passed: true }]
        after  = [{ id: "b", passed: true }]
OUTPUT: []
```

**Explanation:** `a` is not in `after`: it is not a regression.

## See your logs

Put `console.log` anywhere in `task16.ts`, then run `npm run try:basics:16` (or open `task16.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:basics:16 2`.
