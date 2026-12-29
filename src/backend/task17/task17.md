# Search Only My Documents

**Task ID:** BACKEND-017 · **File:** `src/backend/task17/task17.ts` · **Tests:** `npm run test:backend:17` · **Try:** F5 or `npm run try:backend:17`

## REQUIREMENT

Many users keep their documents in one search index, and a user must never find another user's text. Write `searchMine(chunks, userId, queryVector, count)`:

- Take only the chunks whose `userId` is `userId`.
- Sort them by how similar their `vector` is to `queryVector`, the most similar first.
- Return the `text` of the first `count` of them. Fewer chunks than `count` → all of them.

`cosineSimilarity(a, b)` is ready in the starter: it gives how similar two vectors are, from `-1` to `1` (bigger is more similar).

## Example 1

```text
INPUT:  chunks      = [ { userId: "u1", text: "Dogs bark.",     vector: [0, 1] },
                        { userId: "u1", text: "Cats and dogs.", vector: [1, 1] },
                        { userId: "u1", text: "Cats purr.",     vector: [1, 0] },
                        { userId: "u2", text: "Bob's cat.",     vector: [1, 0] } ]
        userId      = "u1"
        queryVector = [1, 0]
        count       = 2
OUTPUT: ["Cats purr.", "Cats and dogs."]
```

**Explanation:** similarities to `[1, 0]`: "Cats purr." 1, "Cats and dogs." 0.71, "Dogs bark." 0. "Bob's cat." is also 1, but it is `u2`'s, so it is never returned to `u1`.

## Example 2

```text
INPUT:  chunks      = [ { userId: "u1", text: "Dogs bark.",     vector: [0, 1] },
                        { userId: "u1", text: "Cats and dogs.", vector: [1, 1] },
                        { userId: "u1", text: "Cats purr.",     vector: [1, 0] },
                        { userId: "u2", text: "Bob's cat.",     vector: [1, 0] } ]
        userId      = "u2"
        queryVector = [1, 0]
        count       = 2
OUTPUT: ["Bob's cat."]
```

**Explanation:** `u2` has only one chunk, so fewer than `count`.

## Example 3

```text
INPUT:  chunks      = [ { userId: "u1", text: "Dogs bark.",     vector: [0, 1] },
                        { userId: "u1", text: "Cats and dogs.", vector: [1, 1] },
                        { userId: "u1", text: "Cats purr.",     vector: [1, 0] },
                        { userId: "u2", text: "Bob's cat.",     vector: [1, 0] } ]
        userId      = "u1"
        queryVector = [0, 1]
        count       = 2
OUTPUT: ["Dogs bark.", "Cats and dogs."]
```

**Explanation:** another question, another order: "Dogs bark." 1, "Cats and dogs." 0.71, "Cats purr." 0.

## Example 4

```text
INPUT:  chunks      = [ { userId: "u1", text: "Dogs bark.",     vector: [0, 1] },
                        { userId: "u1", text: "Cats and dogs.", vector: [1, 1] },
                        { userId: "u1", text: "Cats purr.",     vector: [1, 0] },
                        { userId: "u2", text: "Bob's cat.",     vector: [1, 0] } ]
        userId      = "nobody"
        queryVector = [1, 0]
        count       = 5
OUTPUT: []
```

**Explanation:** no chunk belongs to "nobody".

## See your logs

Put `console.log` anywhere in `task17.ts`, then run `npm run try:backend:17` (or open `task17.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:17 2`.
