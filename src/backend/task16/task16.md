# Prepare a Document for Search

**Task ID:** BACKEND-016 · **Level:** 1 · **File:** `src/backend/task16/task16.ts` · **Tests:** `npm run test:backend:16`

Before search, every piece of a document gets a vector. One call for all pieces is much cheaper than one call for each.

## embedChunks(documentId, texts, embedder)

**REQUIREMENT:**

1. Call `embedder.embed(texts)` **once**. It returns one vector for every text, in the same order.
2. Return one object for every text: `{ id, text, vector }`. The `id` is the document's id, `:`, and the position, starting from 0.

**INPUT:** `embedChunks("d1", ["Cats purr.", "Dogs bark."], embedder)`, the embedder returns `[[1, 0], [0, 1]]`

**OUTPUT:**

```ts
[ { id: "d1:0", text: "Cats purr.", vector: [1, 0] },
  { id: "d1:1", text: "Dogs bark.", vector: [0, 1] } ]
```
