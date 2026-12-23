# Did the Search Find It

**Task ID:** BASIC-018 · **File:** `src/ai-basics/task18/task18.ts` · **Tests:** `npm run test:basics:18` · **Try:** F5 or `npm run try:basics:18`

## REQUIREMENT

A bad RAG answer often comes from a bad search. Write `recallAt(found, relevant, count)`: look only at the first `count` ids of `found` and return how many `relevant` ids are there / the number of `relevant` ids (0 to 1). `relevant` is never empty.

## Example 1

```text
INPUT:  recallAt(found, relevant, count)
        found    = ["a", "b", "c", "d"]
        relevant = ["a", "d"]
        count    = 4
OUTPUT: 1
```

**Explanation:** both are in the first 4.

## Example 2

```text
INPUT:  recallAt(found, relevant, count)
        found    = ["a", "b", "c", "d"]
        relevant = ["a", "d"]
        count    = 2
OUTPUT: 0.5
```

**Explanation:** only `a` is in the first 2.

## Example 3

```text
INPUT:  recallAt(found, relevant, count)
        found    = ["a", "b"]
        relevant = ["x"]
        count    = 2
OUTPUT: 0
```

**Explanation:** `x` was not found.

## Example 4

```text
INPUT:  recallAt(found, relevant, count)
        found    = ["a", "b", "c"]
        relevant = ["c"]
        count    = 2
OUTPUT: 0
```

**Explanation:** `c` was found, but in place 3, after the first 2.

## Example 5

```text
INPUT:  recallAt(found, relevant, count)
        found    = ["a", "b", "c", "d"]
        relevant = ["a", "b", "c", "d"]
        count    = 1
OUTPUT: 0.25
```

**Explanation:** 1 of the 4 relevant ids is in the first 1.

## Example 6

```text
INPUT:  recallAt(found, relevant, count)
        found    = ["a"]
        relevant = ["a", "b"]
        count    = 5
OUTPUT: 0.5
```

**Explanation:** `found` has fewer than 5 ids, so look at all of them: `a` yes, `b` no.

## See your logs

Put `console.log` anywhere in `task18.ts`, then run `npm run try:basics:18` (or open `task18.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:basics:18 2`.
