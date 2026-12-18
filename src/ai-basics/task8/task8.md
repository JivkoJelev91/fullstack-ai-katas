# Find the Best Documents

**Task ID:** BASIC-008 · **Level:** 1 · **File:** `src/ai-basics/task8/task8.ts` · **Tests:** `npm run test:basics:8`

Semantic search: compare the question's vector with every document's vector and take the most similar ones. `cosineSimilarity` from BASIC-007 is already written for you.

## findBest(questionVector, documents, count)

**REQUIREMENT:** Return the ids of the `count` most similar documents, the most similar first.

**INPUT:**

```
questionVector: [1, 0]
documents:      [ { id: "cats", vector: [0, 1] }, { id: "refunds", vector: [1, 0] }, { id: "prices", vector: [4, 3] } ]
count:          2
```

**OUTPUT:**

```
[ "refunds", "prices" ]
```

**Why:** the similarities are cats 0, refunds 1, prices 0.8.

If there are fewer documents than `count`, return all of them, the most similar first. `count` 0 → `[]`. Don't change the `documents` array.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:8`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:8`, your logs are under every test, in the lines that start with `LOG:`.
