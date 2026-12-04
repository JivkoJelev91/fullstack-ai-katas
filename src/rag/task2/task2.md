# Only What Changed

**Task ID:** RAG-002 · **Level:** 1 · **File:** `src/rag/task2/task2.ts` · **Tests:** `npm run test:rag:2`

Every vector costs money. When the documents are updated, make new vectors only for the changed ones.

## whatChanged(saved, now)

**REQUIREMENT:** Both are objects: document id → text. Return two lists of ids:

- `embed`: the documents in `now` that are new or have another text
- `remove`: the documents in `saved` that are not in `now`

**INPUT:**

```ts
saved: { a: "cats", b: "dogs", c: "birds" }
now:   { a: "cats", b: "wolves", d: "fish" }
```

**OUTPUT:** `{ embed: ["b", "d"], remove: ["c"] }`

**Why:** `a` is the same, `b` is changed, `c` is gone, `d` is new.
