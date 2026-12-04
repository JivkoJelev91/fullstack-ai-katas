# Filter for a Vector Database

**Task ID:** RAG-004 · **Level:** 1 · **File:** `src/rag/task4/task4.ts` · **Tests:** `npm run test:rag:4`

A vector database like **Qdrant** can search only in some documents. You tell it which with a filter.

## Explanation

A filter in Qdrant is an object with a list `must`. All rules in the list must be true.

| What | What it does |
| --- | --- |
| `key` | the name of the field |
| `match: { value }` | the field is exactly this |
| `match: { any }` | the field is one of these |

## buildFilter(companyId, documentIds)

**REQUIREMENT:** Return a filter for this `companyId`. If there are `documentIds`, add a second rule for `documentId`.

| INPUT | OUTPUT |
| --- | --- |
| `"acme"`, `[]` | `{ must: [{ key: "companyId", match: { value: "acme" } }] }` |
| `"acme"`, `["d1", "d2"]` | `{ must: [{ key: "companyId", match: { value: "acme" } }, { key: "documentId", match: { any: ["d1", "d2"] } }] }` |
