# Prepare a Document for Search

**Task ID:** BACKEND-016 · **File:** `src/backend/task16/task16.ts` · **Tests:** `npm run test:backend:16`

## REQUIREMENT

One call for all pieces is much cheaper than one per piece. Write `embedChunks(documentId, texts, embedder)`: call `embedder.embed(texts)` once (one vector per text, same order) and return `{ id, text, vector }` for every text, where `id` is `<documentId>:<position from 0>`.

## Example 1

```text
INPUT:  documentId = "d1", texts = ["Cats purr.", "Dogs bark."], the embedder returns [[1, 0], [0, 1]]
OUTPUT: [ { id: "d1:0", text: "Cats purr.", vector: [1, 0] },
          { id: "d1:1", text: "Dogs bark.", vector: [0, 1] } ]
```
