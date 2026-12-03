# Did the Search Find It

**Task ID:** BASIC-018 · **Level:** 1 · **File:** `src/ai-basics/task18/task18.ts` · **Tests:** `npm run test:basics:18`

In RAG, a bad answer often comes from a bad search: the right document was never found. Recall measures this: how many of the right documents are among the first results?

## recallAt(found, relevant, count)

**REQUIREMENT:** Look only at the first `count` ids in `found`. Return what part of the `relevant` ids is there: a number from `0` to `1`. `relevant` is never empty.

| found | relevant | count | OUTPUT | Why |
| --- | --- | --- | --- | --- |
| `["a", "b", "c", "d"]` | `["a", "d"]` | 4 | `1` | both are found |
| `["a", "b", "c", "d"]` | `["a", "d"]` | 2 | `0.5` | only a is in the first 2 |
| `["a", "b"]` | `["x"]` | 2 | `0` | x is not found |
