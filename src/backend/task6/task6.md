# Both or Nothing

**Task ID:** BACKEND-006 · **File:** `src/backend/task6/task6.ts` · **Tests:** `npm run test:backend:6` · **Try:** F5 or `npm run try:backend:6`

## REQUIREMENT

A question without its answer is broken data. Write `saveExchange(db, question, answer)`: insert two rows into `messages(role, content)`: first `role` `"user"` with `question`, then `role` `"assistant"` with `answer`. Both inserts are inside one transaction, so if the second one throws, the database undoes the first one too, and `saveExchange` throws.

The table `messages(id, role, content)`: `id` is a number the database gives itself, `content` can't be `null`.

A transaction: `await db.transaction(async (tx) => { ... })`. Inside it, send every query with `tx.query(sql, [role, content])`, not with `db`. When something inside throws, the transaction is undone and `db.transaction` throws that error. The values go in as `$1, $2`, never glued into the SQL text, so a text with `'` or `"` is saved as it is.

`saveExchange` returns nothing. OUTPUT is the table at the end.

## Example 1

```text
INPUT:  db = messages: []
        question = "Hi", answer = "Hello!"
OUTPUT: messages = [ { role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" } ]
```

**Explanation:** both inserts work, so both rows are saved.

## Example 2

```text
INPUT:  db = messages: [ { role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" } ]
        question = "Where?", answer = null
        the call throws, so the example calls again with question = "Where?", answer = "In Sofia"
OUTPUT: messages = [ { role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" },
                     { role: "user", content: "Where?" }, { role: "assistant", content: "In Sofia" } ]
```

**Explanation:** in the first call the second insert fails, because `content` can't be `null`. So its "Where?" is undone too, and only the "Where?" of the second call is in the table.

## Example 3

```text
INPUT:  db = messages: [ { role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" } ]
        question = "It's fine?", answer = 'He said "yes"'
OUTPUT: messages = [ { role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" },
                     { role: "user", content: "It's fine?" }, { role: "assistant", content: 'He said "yes"' } ]
```

**Explanation:** the new rows come after the old ones, and the quotes are saved as they are.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:backend:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and the table after it. For another example, add its number: `npm run try:backend:6 2`.
