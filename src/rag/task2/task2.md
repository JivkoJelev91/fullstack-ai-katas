# Only What Changed

**Task ID:** RAG-002 · **File:** `src/rag/task2/task2.ts` · **Tests:** `npm run test:rag:2` · **Try:** F5 or `npm run try:rag:2`

## REQUIREMENT

Every vector costs money, so after the documents change, you embed again only what changed. Write `whatChanged(saved, now)`. Both are objects `document id → text`: `saved` is what is in the search index, `now` is what the documents are now. Return `{ embed, remove }`:

- `embed`: the ids in `now` that are not in `saved`, or that have another text there. In the order of the keys of `now`.
- `remove`: the ids in `saved` that are not in `now`. In the order of the keys of `saved`.

`Object.keys(obj)` gives the keys in order; `key in obj` says if a key is there.

## Example 1

```text
INPUT:  saved = { a: "cats", b: "dogs", c: "birds" }
        now   = { a: "cats", b: "wolves", d: "fish" }
OUTPUT: { embed: ["b", "d"], remove: ["c"] }
```

**Explanation:** a is the same, b has another text, c is gone, d is new.

## Example 2

```text
INPUT:  saved = { a: "cats" }
        now   = { a: "cats" }
OUTPUT: { embed: [], remove: [] }
```

**Explanation:** nothing changed, so nothing costs money.

## Example 3

```text
INPUT:  saved = { a: "cats" }
        now   = { b: "cats" }
OUTPUT: { embed: ["b"], remove: ["a"] }
```

**Explanation:** the text is the same, but the id is another: b is new and a is gone.

## Example 4

```text
INPUT:  saved = { a: "cats", b: "dogs" }
        now   = { a: "lions", b: "wolves" }
OUTPUT: { embed: ["a", "b"], remove: [] }
```

**Explanation:** both texts changed; nothing is gone.

## See your logs

Put `console.log` anywhere in `task2.ts`, then run `npm run try:rag:2` (or open `task2.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:rag:2 2`.
