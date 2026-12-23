# Filter for a Vector Database

**Task ID:** RAG-004 · **File:** `src/rag/task4/task4.ts` · **Tests:** `npm run test:rag:4` · **Try:** F5 or `npm run try:rag:4`

## REQUIREMENT

A vector database like Qdrant can search only in some documents. You give it a filter: `{ must: [rule, rule, ...] }`, and a document is searched only if all rules in `must` are true for it. A rule has one of two forms:

- `{ key, match: { value } }`: the field `key` of the document is exactly `value`.
- `{ key, match: { any: [...] } }`: the field `key` is one of the values in the list.

Write `buildFilter(companyId, documentIds)`: the first rule says the field `"companyId"` is `companyId`, so a company never sees another company's documents. If `documentIds` has ids, a second rule says the field `"documentId"` is one of them. If `documentIds` is `[]`, there is only the first rule (search all documents of the company).

## Example 1

```text
INPUT:  companyId = "acme", documentIds = []
OUTPUT: { must: [ { key: "companyId", match: { value: "acme" } } ] }
```

**Explanation:** no document ids, so only the company rule.

## Example 2

```text
INPUT:  companyId = "acme", documentIds = ["d1", "d2"]
OUTPUT: { must: [ { key: "companyId", match: { value: "acme" } },
                  { key: "documentId", match: { any: ["d1", "d2"] } } ] }
```

**Explanation:** only d1 and d2 of acme are searched.

## Example 3

```text
INPUT:  companyId = "globex", documentIds = ["x"]
OUTPUT: { must: [ { key: "companyId", match: { value: "globex" } },
                  { key: "documentId", match: { any: ["x"] } } ] }
```

**Explanation:** one id is still a list in `any`.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:rag:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:rag:4 2`.
