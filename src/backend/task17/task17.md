# Search Only My Documents

**Task ID:** BACKEND-017 · **File:** `src/backend/task17/task17.ts` · **Tests:** `npm run test:backend:17`

## REQUIREMENT

Search like BASIC-008, but a user must never find another user's text. Write `searchMine(chunks, userId, queryVector, count)`: take only this user's chunks, sort them by similarity to `queryVector` (most similar first) and return the `text` of the first `count`. `cosineSimilarity` is ready in the starter.

## Example 1

```text
INPUT:  chunks = [ { userId: "u1", text: "Dogs bark.",     vector: [0, 1] },
                   { userId: "u1", text: "Cats and dogs.", vector: [1, 1] },
                   { userId: "u1", text: "Cats purr.",     vector: [1, 0] },
                   { userId: "u2", text: "Bob's cat.",     vector: [1, 0] } ]
        userId = "u1", queryVector = [1, 0], count = 2
OUTPUT: ["Cats purr.", "Cats and dogs."]
```

**Explanation:** "Bob's cat." is as similar as "Cats purr.", but it is `u2`'s, so it is never returned.
