# Find the Best Documents

**Task ID:** BASIC-008 · **File:** `src/ai-basics/task8/task8.ts` · **Tests:** `npm run test:basics:8` · **Try:** F5 or `npm run try:basics:8`

## REQUIREMENT

Semantic search: write `findBest(questionVector, documents, count)`. Compare the question's vector with every document's vector, and return the ids of the `count` most similar documents, the most similar first. Fewer documents than `count` → all of them.

`cosineSimilarity(a, b)` is ready in the starter: it gives how similar two vectors are, from `-1` to `1` (bigger is more similar). `documents` belongs to the caller, so sort a copy (`[...documents]`), not `documents` itself.

## Example 1

```text
INPUT:  questionVector = [1, 0]
        documents      = [ { id: "cats", vector: [0, 1] }, { id: "refunds", vector: [1, 0] }, { id: "prices", vector: [4, 3] } ]
        count          = 2
OUTPUT: ["refunds", "prices"]
```

**Explanation:** similarities: cats 0, refunds 1, prices 0.8. The best 2 are refunds, prices.

## Example 2

```text
INPUT:  questionVector = [0, 1]
        documents      = [ { id: "cats", vector: [0, 1] }, { id: "refunds", vector: [1, 0] }, { id: "prices", vector: [4, 3] } ]
        count          = 1
OUTPUT: ["cats"]
```

**Explanation:** another question, another best document.

## Example 3

```text
INPUT:  questionVector = [1, 0]
        documents      = [ { id: "cats", vector: [0, 1] }, { id: "refunds", vector: [1, 0] }, { id: "prices", vector: [4, 3] } ]
        count          = 10
OUTPUT: ["refunds", "prices", "cats"]
```

**Explanation:** only 3 documents, so all of them, best first.

## Example 4

```text
INPUT:  questionVector = [4, 3]
        documents      = [ { id: "cats", vector: [0, 1] }, { id: "refunds", vector: [1, 0] }, { id: "prices", vector: [4, 3] } ]
        count          = 3
OUTPUT: ["prices", "refunds", "cats"]
```

**Explanation:** similarities: prices 1, refunds 0.8, cats 0.6.

## Example 5

```text
INPUT:  questionVector = [1, 0]
        documents      = [ { id: "cats", vector: [0, 1] }, { id: "refunds", vector: [1, 0] }, { id: "prices", vector: [4, 3] } ]
        count          = 0
OUTPUT: []
```

**Explanation:** `count` is 0, so no document is returned.

## See your logs

Put `console.log` anywhere in `task8.ts`, then run `npm run try:basics:8` (or open `task8.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:basics:8 2`.
