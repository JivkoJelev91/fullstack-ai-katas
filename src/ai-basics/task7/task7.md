# Cosine Similarity

**Task ID:** BASIC-007 · **File:** `src/ai-basics/task7/task7.ts` · **Tests:** `npm run test:basics:7` · **Try:** F5 or `npm run try:basics:7`

## REQUIREMENT

Write `cosineSimilarity(a, b)`. An embedding turns a text into a list of numbers (a vector), and texts with a similar meaning get vectors that point in a similar direction. Cosine similarity says how similar the directions are: `1` = the same direction, `0` = nothing in common, `-1` = the opposite direction.

```
          a[0]*b[0] + a[1]*b[1] + ...
-----------------------------------------------
sqrt(a[0]² + a[1]² + ...) * sqrt(b[0]² + b[1]² + ...)
```

If one of the vectors has only zeros, return `0` (the formula would divide by 0). Don't round.

## INPUT

`a`, `b`: two vectors with the same length (any length, for example 2 or 3 numbers).

## OUTPUT

A number from `-1` to `1`.

## EXPLANATION

### Example 1

```text
INPUT:  a = [3, 4], b = [4, 3]
OUTPUT: 0.96
```

Top: 3*4 + 4*3 = 24. Bottom: sqrt(3² + 4²) * sqrt(4² + 3²) = 5 * 5 = 25. 24 / 25 = 0.96.

### Example 2

```text
INPUT:  a = [1, 0], b = [5, 0]
OUTPUT: 1
```

Top: 1*5 + 0*0 = 5. Bottom: 1 * 5 = 5. 5 / 5 = 1: `b` is longer, but it points the same way.

### Example 3

```text
INPUT:  a = [0, 0], b = [1, 2]
OUTPUT: 0
```

`a` has only zeros, so the answer is `0`.

## See your logs

Open `task7.ts` and press **F5**. It calls `cosineSimilarity` once, with Example 1, and shows only your `console.log`.
