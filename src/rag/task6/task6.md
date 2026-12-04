# How Soon Is the Right One

**Task ID:** RAG-006 · **Level:** 1 · **File:** `src/rag/task6/task6.ts` · **Tests:** `npm run test:rag:6`

BASIC-018 checks if the search found the right document. This one checks how high it is. The first place is much better than the fifth.

## firstHit(found, relevant)

**REQUIREMENT:** Find the first id in `found` that is also in `relevant`. Return `1 / its place` (the first place is 1). If there is none, return `0`.

| found | relevant | OUTPUT |
| --- | --- | --- |
| `["a", "b", "c"]` | `["a"]` | `1` |
| `["a", "b", "c"]` | `["c", "b"]` | `0.5` (`b` is in 2nd place) |
| `["a", "b", "c"]` | `["x"]` | `0` |
