# Did the Search Find It

**Task ID:** BASIC-018 · **File:** `src/ai-basics/task18/task18.ts` · **Tests:** `npm run test:basics:18` · **Try:** F5 or `npm run try:basics:18`

## REQUIREMENT

A bad RAG answer often comes from a bad search. Write `recallAt(found, relevant, count)`: look only at the first `count` ids of `found` and return how many `relevant` ids are there / the number of `relevant` ids (0 to 1). `relevant` is never empty.

## Example 1

```text
INPUT:  found = ["a", "b", "c", "d"], relevant = ["a", "d"], count = 4
OUTPUT: 1
```

**Explanation:** both are in the first 4.

## Example 2

```text
INPUT:  found = ["a", "b", "c", "d"], relevant = ["a", "d"], count = 2
OUTPUT: 0.5
```

**Explanation:** only `a` is in the first 2.

## Example 3

```text
INPUT:  found = ["a", "b"], relevant = ["x"], count = 2
OUTPUT: 0
```

## Example 4

```text
INPUT:  found = ["a"], relevant = ["a", "b"], count = 5
OUTPUT: 0.5
```

**Explanation:** `found` has fewer than 5 ids, so look at all of them: `a` yes, `b` no.

## See your logs

Put `console.log` anywhere in `task18.ts`, then run `npm run try:basics:18` (or open `task18.ts` and press **F5**). It calls `recallAt` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:18 2`.
