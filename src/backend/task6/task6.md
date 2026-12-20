# Both or Nothing

**Task ID:** BACKEND-006 · **File:** `src/backend/task6/task6.ts` · **Tests:** `npm run test:backend:6` · **Try:** F5 or `npm run try:backend:6`

## REQUIREMENT

Write `saveExchange(db, question, answer)`. Insert two rows in `messages`, in this order: `role` `"user"` with `question` as `content`, then `role` `"assistant"` with `answer`. Both are saved, or neither is: a question without its answer is broken data.

For that, run both inserts in one **transaction**: `db.transaction(async (tx) => { ... })`. Send both queries with `tx.query(sql, [role, content])`: only queries sent through `tx` are in the transaction and are undone together. If one of them throws, the database undoes all of them, and `saveExchange` throws that error. Put the values in `$1` and `$2`, never inside the SQL text.

The table `messages` has the columns `id` (filled in by the database), `role` and `content`, and `content` can't be `null`.

## INPUT

`db`: the database. `question`: the user's text. `answer`: the model's text, or `null` when the model failed.

## OUTPUT

Nothing (`void`). The rows are in the table.

## EXPLANATION

Each example is one call of `saveExchange`. What is in `messages` before the call is part of its INPUT.

### Example 1

```text
INPUT:  messages is empty, question = "Hi", answer = "Hello!"
OUTPUT: messages: user "Hi", assistant "Hello!"
```

Both inserts work, so the transaction saves both rows.

### Example 2

```text
INPUT:  messages: user "Hi", assistant "Hello!"
        question = "Hi", answer = null
OUTPUT: throws an error; messages is still: user "Hi", assistant "Hello!"
```

The first insert (user "Hi") works, but the second fails, because `content` can't be `null`. So the transaction undoes the first one too: no new row is saved.

## See your logs

Open `task6.ts` and press **F5**. It calls `saveExchange` once, with Example 1, shows your `console.log` and then the table.
