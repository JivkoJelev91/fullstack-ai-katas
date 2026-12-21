# Cosine Similarity

**Task ID:** BASIC-007 · **File:** `src/ai-basics/task7/task7.ts` · **Tests:** `npm run test:basics:7` · **Try:** F5 or `npm run try:basics:7`

## REQUIREMENT

An embedding turns a text into a vector (a list of numbers); similar texts point in a similar direction. Write `cosineSimilarity(a, b)`: `1` = same direction, `0` = nothing in common, `-1` = opposite. If a vector has only zeros, return `0`. Don't round.

```
          a[0]*b[0] + a[1]*b[1] + ...
-----------------------------------------------
sqrt(a[0]² + a[1]² + ...) * sqrt(b[0]² + b[1]² + ...)
```

## Example 1

```text
INPUT:  a = [3, 4], b = [4, 3]
OUTPUT: 0.96
```

**Explanation:** top 3*4 + 4*3 = 24, bottom 5 * 5 = 25, 24 / 25 = 0.96.

## Example 2

```text
INPUT:  a = [1, 0], b = [5, 0]
OUTPUT: 1
```

**Explanation:** 5 / (1 * 5) = 1: `b` is longer, but points the same way.

## Example 3

```text
INPUT:  a = [1, 0], b = [-1, 0]
OUTPUT: -1
```

**Explanation:** opposite directions.

## Example 4

```text
INPUT:  a = [0, 0], b = [1, 2]
OUTPUT: 0
```

**Explanation:** `a` has only zeros, so `0` (the formula would divide by 0).

## See your logs

Put `console.log` anywhere in `task7.ts`, then run `npm run try:basics:7` (or open `task7.ts` and press **F5**). It calls `cosineSimilarity` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:7 2`.
