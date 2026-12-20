# Filter for a Vector Database

**Task ID:** RAG-004 · **File:** `src/rag/task4/task4.ts` · **Tests:** `npm run test:rag:4`

## REQUIREMENT

A vector database like Qdrant can search only in some documents: a filter has a list `must` of rules that must all be true; a rule is `{ key, match: { value } }` (exactly this) or `{ key, match: { any: [...] } }` (one of these). Write `buildFilter(companyId, documentIds)`: a rule for `companyId`, and if there are `documentIds`, a second rule for `documentId`.

## Example 1

```text
INPUT:  companyId = "acme", documentIds = []
OUTPUT: { must: [ { key: "companyId", match: { value: "acme" } } ] }
```

## Example 2

```text
INPUT:  companyId = "acme", documentIds = ["d1", "d2"]
OUTPUT: { must: [ { key: "companyId", match: { value: "acme" } },
                  { key: "documentId", match: { any: ["d1", "d2"] } } ] }
```
