# How Soon Is the Right One

**Task ID:** RAG-006 · **File:** `src/rag/task6/task6.ts` · **Tests:** `npm run test:rag:6`

## REQUIREMENT

BASIC-018 checks if the right document was found; this checks how high it is. Write `firstHit(found, relevant)`: find the first id in `found` that is in `relevant` and return `1 / its place` (the first place is 1), or `0` if there is none.

## Example 1

```text
INPUT:  found = ["a", "b", "c"], relevant = ["a"]
OUTPUT: 1
```

## Example 2

```text
INPUT:  found = ["a", "b", "c"], relevant = ["c", "b"]
OUTPUT: 0.5
```

**Explanation:** b is the first relevant one, in place 2.

## Example 3

```text
INPUT:  found = ["a", "b", "c"], relevant = ["x"]
OUTPUT: 0
```
