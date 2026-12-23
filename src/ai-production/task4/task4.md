# May We Release It

**Task ID:** AIOPS-004 · **File:** `src/ai-production/task4/task4.ts` · **Tests:** `npm run test:aiops:4` · **Try:** F5 or `npm run try:aiops:4`

## REQUIREMENT

Before a new prompt goes out, compare its scores with the old ones. Write `whatDropped(before, after, allowed)`: return the names of the scores that dropped by more than `allowed` (`before - after > allowed`), in the order of the keys of `before`. Both objects have the same keys.

## Example 1

```text
INPUT:  whatDropped(before, after, allowed)
        before  = { correct: 90, polite: 80, short: 70 }
        after   = { correct: 85, polite: 78, short: 95 }
        allowed = 2
OUTPUT: ["correct"]
```

**Explanation:** correct dropped by 5; polite by 2, which is allowed; short got better.

## Example 2

```text
INPUT:  whatDropped(before, after, allowed)
        before  = { a: 10, b: 10 }
        after   = { a: 5, b: 5 }
        allowed = 2
OUTPUT: ["a", "b"]
```

**Explanation:** both dropped by 5; the names are in the order of `before`.

## Example 3

```text
INPUT:  whatDropped(before, after, allowed)
        before  = { a: 10 }
        after   = { a: 7 }
        allowed = 3
OUTPUT: []
```

**Explanation:** dropped by exactly 3, which is allowed.

## Example 4

```text
INPUT:  whatDropped(before, after, allowed)
        before  = { a: 10 }
        after   = { a: 6 }
        allowed = 3
OUTPUT: ["a"]
```

**Explanation:** dropped by 4, one more than allowed.

## Example 5

```text
INPUT:  whatDropped(before, after, allowed)
        before  = { a: 10, b: 10 }
        after   = { a: 9, b: 11 }
        allowed = 0
OUTPUT: ["a"]
```

**Explanation:** no drop is allowed: `a` dropped by 1; `b` got better.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:aiops:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:aiops:4 2`.
