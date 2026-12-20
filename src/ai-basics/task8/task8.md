# Find the Best Documents

**Task ID:** BASIC-008 · **File:** `src/ai-basics/task8/task8.ts` · **Tests:** `npm run test:basics:8` · **Try:** F5 or `npm run try:basics:8`

## REQUIREMENT

Write `findBest(questionVector, documents, count)`. This is semantic search: compare the question's vector with every document's vector, and return the ids of the `count` most similar documents, the most similar first.

- Fewer documents than `count` → return all of them, the most similar first. `count` = 0 → `[]`.
- The `documents` array stays as it was, because the caller uses it again for the next question. Sort a copy.

`cosineSimilarity(a, b)` from BASIC-007 is ready in the starter.

## INPUT

`questionVector`: the question's vector. `documents`: `{ id, vector }` items. `count`: how many ids to return.

## OUTPUT

A list of ids.

## EXPLANATION

### Example

```text
INPUT:  questionVector = [1, 0], count = 2
        documents = [ { id: "cats", vector: [0, 1] }, { id: "refunds", vector: [1, 0] }, { id: "prices", vector: [4, 3] } ]
OUTPUT: ["refunds", "prices"]
```

The similarities with `[1, 0]` are: cats 0, refunds 1, prices 0.8. Sorted from the most similar: refunds, prices, cats. The first 2 are returned.

## See your logs

Open `task8.ts` and press **F5**. It calls `findBest` once, with the example above, and shows only your `console.log`.
