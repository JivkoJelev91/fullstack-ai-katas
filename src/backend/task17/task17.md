# Search Only My Documents

**Task ID:** BACKEND-017 · **Level:** 1 · **File:** `src/backend/task17/task17.ts` · **Tests:** `npm run test:backend:17`

Search like in BASIC-008, with one more rule: a user must never find another user's text. `cosineSimilarity` is written for you.

## searchMine(chunks, userId, queryVector, count)

**REQUIREMENT:**

1. Take only the chunks of this user.
2. Sort them by similarity to `queryVector`, the most similar first.
3. Return the `text` of the first `count`.

**INPUT:** `searchMine(chunks, "u1", [1, 0], 2)`

| userId | text | vector |
| --- | --- | --- |
| u1 | Dogs bark. | `[0, 1]` |
| u1 | Cats and dogs. | `[1, 1]` |
| u1 | Cats purr. | `[1, 0]` |
| u2 | Bob's cat. | `[1, 0]` |

**OUTPUT:** `["Cats purr.", "Cats and dogs."]`
