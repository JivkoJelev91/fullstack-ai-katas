# Both or Nothing

**Task ID:** BACKEND-006 · **File:** `src/backend/task6/task6.ts` · **Tests:** `npm run test:backend:6` · **Try:** F5 or `npm run try:backend:6`

## REQUIREMENT

A question without its answer is broken data. Write `saveExchange(db, question, answer)`: insert `role` `"user"` with `question`, then `role` `"assistant"` with `answer`, inside one transaction `db.transaction(async (tx) => { ... })`, sending both with `tx.query(sql, [role, content])`. If one throws, the database undoes both and `saveExchange` throws. `content` can't be `null`.

## Example 1

```text
INPUT:  db = messages: [], question = "Hi", answer = "Hello!"
OUTPUT: messages = [ { role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" } ]
```

**Explanation:** both inserts work, so both rows are saved.

## Example 2

```text
INPUT:  db = messages: [ { role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" } ], question = "Hi", answer = null
OUTPUT: throws; messages = [ { role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" } ]
```

**Explanation:** the second insert fails (`null` content), so the first one is undone too.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:backend:6` (or open `task6.ts` and press **F5**). It calls `saveExchange` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:backend:6 2`.
