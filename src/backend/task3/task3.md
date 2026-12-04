# Create a Table

**Task ID:** BACKEND-003 · **Level:** 1 · **File:** `src/backend/task3/task3.ts` · **Tests:** `npm run test:backend:3`

A database keeps your data in tables. Good rules in the table stop bad data, even when the code has a bug. The `users` table is done. You write the SQL for `messages`.

## Explanation

| What | What it does |
| --- | --- |
| `PRIMARY KEY` | every row has its own value, and it finds the row |
| `NOT NULL` | the value can't be missing |
| `REFERENCES table(column)` | the value must exist in the other table |
| `CHECK (column IN (...))` | only these values are allowed |

## createMessages

**REQUIREMENT:** Write the SQL that creates the table `messages`:

| Column | Type | Rule |
| --- | --- | --- |
| `id` | `TEXT` | primary key |
| `user_id` | `TEXT` | not null, must exist in `users(id)` |
| `role` | `TEXT` | not null, only `'user'` or `'assistant'` |
| `content` | `TEXT` | not null |

There is one user, `u1`.

| INPUT: a new row | OUTPUT |
| --- | --- |
| `m1`, `u1`, `user`, `Hi` | saved |
| `m2`, `nobody`, `user`, `Hi` | error: no such user |
| `m2`, `u1`, `system`, `Hi` | error: wrong role |
| `m2`, `u1`, `user`, `null` | error: no content |
