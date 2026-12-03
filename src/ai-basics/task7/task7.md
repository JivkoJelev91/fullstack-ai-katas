# Cosine Similarity

**Task ID:** BASIC-007 · **Level:** 1 · **File:** `src/ai-basics/task7/task7.ts` · **Tests:** `npm run test:basics:7`

An embedding turns a text into a list of numbers (a vector). Texts with a similar meaning get vectors that point in a similar direction. Cosine similarity measures this: `1` = same direction, `0` = nothing in common.

## cosineSimilarity(a, b)

**REQUIREMENT:** Return the cosine similarity of two vectors with the same length:

```
          a[0]*b[0] + a[1]*b[1] + ...
-----------------------------------------------
sqrt(a[0]² + a[1]² + ...) * sqrt(b[0]² + b[1]² + ...)
```

If one of the vectors has only zeros, return `0`.

| a | b | OUTPUT | Why |
| --- | --- | --- | --- |
| `[1, 0]` | `[1, 0]` | `1` | the same |
| `[1, 0]` | `[5, 0]` | `1` | same direction, only longer |
| `[1, 0]` | `[0, 1]` | `0` | nothing in common |
| `[3, 4]` | `[4, 3]` | `0.96` | (12 + 12) / (5 * 5) |
| `[0, 0]` | `[1, 2]` | `0` | only zeros |
