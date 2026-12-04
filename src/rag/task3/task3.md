# Join Two Searches

**Task ID:** RAG-003 · **Level:** 2 · **File:** `src/rag/task3/task3.ts` · **Tests:** `npm run test:rag:3`

Search by words finds exact names. Search by meaning finds similar texts. The best results come from both together.

## joinResults(byWords, byMeaning)

**REQUIREMENT:** Both lists have ids, the best first.

1. Every id gets points for its place in a list: 1st place is `1`, 2nd is `1/2`, 3rd is `1/3`, and so on.
2. An id that is in both lists gets the sum.
3. Return all ids once, the most points first.

**INPUT:** `byWords: ["a", "b", "c"]`, `byMeaning: ["c", "a"]`

| id | byWords | byMeaning | Points |
| --- | --- | --- | --- |
| a | 1 | 1/2 | 1.5 |
| b | 1/2 | – | 0.5 |
| c | 1/3 | 1 | 1.33 |

**OUTPUT:** `["a", "c", "b"]`
