# Both or Nothing

**Task ID:** BACKEND-006 · **Level:** 1 · **File:** `src/backend/task6/task6.ts` · **Tests:** `npm run test:backend:6`

A question without an answer is broken data. A **transaction** saves both rows or none of them.

## Explanation

A transaction starts, runs its queries, and saves all of them at the end. If one fails, all of them are undone.

`db.transaction(...)` takes an async function and gives it `tx`. Only the queries sent with `tx` are in the transaction.

## saveExchange(db, question, answer)

**REQUIREMENT:** In one transaction, insert two rows in `messages`: first `user` with the question, then `assistant` with the answer. The columns are `role` and `content`.

| INPUT | OUTPUT: the table `messages` |
| --- | --- |
| `saveExchange(db, "Hi", "Hello!")` | `user: Hi`, `assistant: Hello!` |
| `saveExchange(db, "Hi", null)` | an error (`content` can't be `null`), and no new rows |
