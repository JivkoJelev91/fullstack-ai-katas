# How Soon Is the Right One

**Task ID:** RAG-006 · **File:** `src/rag/task6/task6.ts` · **Tests:** `npm run test:rag:6` · **Try:** F5 or `npm run try:rag:6`

## REQUIREMENT

BASIC-018 checks if the right document was found; this checks how high it is. Write `firstHit(found, relevant)`: find the first id in `found` that is in `relevant` and return `1 / its place` (the first place is 1), or `0` if there is none. Don't round.

## Example 1

```text
INPUT:  firstHit(found, relevant)
        found    = ["a", "b", "c"]
        relevant = ["a"]
OUTPUT: 1
```

**Explanation:** `a` is in place 1: 1 / 1.

## Example 2

```text
INPUT:  firstHit(found, relevant)
        found    = ["a", "b", "c"]
        relevant = ["c", "b"]
OUTPUT: 0.5
```

**Explanation:** `b` is the first relevant one in `found`, in place 2. The order of `relevant` doesn't matter.

## Example 3

```text
INPUT:  firstHit(found, relevant)
        found    = ["a", "b", "c"]
        relevant = ["x"]
OUTPUT: 0
```

**Explanation:** no relevant id was found.

## Example 4

```text
INPUT:  firstHit(found, relevant)
        found    = ["a", "b", "c", "d"]
        relevant = ["d"]
OUTPUT: 0.25
```

**Explanation:** place 4: 1 / 4.

## Example 5

```text
INPUT:  firstHit(found, relevant)
        found    = ["x", "y", "a", "b"]
        relevant = ["b", "a"]
OUTPUT: 0.3333333333333333
```

**Explanation:** `a` is in place 3: 1 / 3.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:rag:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:rag:6 2`.
