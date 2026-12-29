# Prepare a Document for Search

**Task ID:** BACKEND-016 · **File:** `src/backend/task16/task16.ts` · **Tests:** `npm run test:backend:16` · **Try:** F5 or `npm run try:backend:16`

## REQUIREMENT

Before search, every piece (chunk) of a document gets a vector. One call for all pieces is much cheaper than one call per piece. Write `embedChunks(documentId, texts, embedder)`:

- Call `await embedder.embed(texts)` once, with all texts. It gives one vector per text, in the same order: `vectors[0]` is the vector of `texts[0]`.
- Return `{ id, text, vector }` for every text, in the order of `texts`. `id` is `<documentId>:<position of the text, from 0>`.

The `embedder` in the examples gives the vectors only when it gets all texts in one call. Any other call throws `Error("embed got <what it got>: send all texts in one call")`, so a wrong call shows up in OUTPUT.

## Example 1

```text
INPUT:  documentId = "d1"
        texts      = ["Cats purr.", "Dogs bark."]
        embedder   = for ["Cats purr.", "Dogs bark."] gives [[1, 0], [0, 1]]
OUTPUT: [ { id: "d1:0", text: "Cats purr.", vector: [1, 0] },
          { id: "d1:1", text: "Dogs bark.", vector: [0, 1] } ]
```

**Explanation:** "Cats purr." is at position 0, so its id is `d1:0` and its vector is the first one.

## Example 2

```text
INPUT:  documentId = "notes"
        texts      = ["a", "b", "c"]
        embedder   = for ["a", "b", "c"] gives [[1, 1], [2, 2], [3, 3]]
OUTPUT: [ { id: "notes:0", text: "a", vector: [1, 1] },
          { id: "notes:1", text: "b", vector: [2, 2] },
          { id: "notes:2", text: "c", vector: [3, 3] } ]
```

**Explanation:** the text at position 0 gets the first vector, the text at position 1 the second, and so on.

## Example 3

```text
INPUT:  documentId = "d2"
        texts      = ["same", "same"]
        embedder   = for ["same", "same"] gives [[5, 5], [6, 6]]
OUTPUT: [ { id: "d2:0", text: "same", vector: [5, 5] },
          { id: "d2:1", text: "same", vector: [6, 6] } ]
```

**Explanation:** the id comes from the position, not from the text, so two equal texts get different ids.

## See your logs

Put `console.log` anywhere in `task16.ts`, then run `npm run try:backend:16` (or open `task16.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:16 2`.
