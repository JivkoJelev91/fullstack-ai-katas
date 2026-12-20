# Only What Changed

**Task ID:** RAG-002 · **File:** `src/rag/task2/task2.ts` · **Tests:** `npm run test:rag:2`

## REQUIREMENT

Every vector costs money, so after an update embed only what changed. Write `whatChanged(saved, now)`: both are objects document id → text. Return `{ embed, remove }`: `embed` = ids in `now` that are new or have another text; `remove` = ids in `saved` that are not in `now`.

## Example 1

```text
INPUT:  saved = { a: "cats", b: "dogs", c: "birds" }
        now   = { a: "cats", b: "wolves", d: "fish" }
OUTPUT: { embed: ["b", "d"], remove: ["c"] }
```

**Explanation:** a is the same, b changed, c is gone, d is new.
