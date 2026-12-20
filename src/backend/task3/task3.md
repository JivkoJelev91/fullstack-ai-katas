# Create a Table

**Task ID:** BACKEND-003 · **File:** `src/backend/task3/task3.ts` · **Tests:** `npm run test:backend:3` · **Try:** F5 or `npm run try:backend:3`

## REQUIREMENT

In `createMessages`, write the SQL that creates the table `messages`. Its rules must refuse bad rows, so bad data can't be saved even when the code has a bug.

| Column | Type | Rule | SQL for the rule |
| --- | --- | --- | --- |
| `id` | `TEXT` | every row has its own id | `PRIMARY KEY` |
| `user_id` | `TEXT` | must be there and must be an `id` in `users` | `NOT NULL REFERENCES users(id)` |
| `role` | `TEXT` | must be there, only `'user'` or `'assistant'` | `NOT NULL CHECK (role IN ('user', 'assistant'))` |
| `content` | `TEXT` | must be there | `NOT NULL` |

The table `users` is in the starter, and it has one user, `u1`.

## INPUT

A new row for `messages`: `id`, `user_id`, `role`, `content`.

## OUTPUT

The row is saved, or the database refuses it with an error.

## EXPLANATION

Each example is one new row, in a table that already has the row `m1, u1, user, Hi`.

### Example 1

```text
INPUT:  m2, u1, assistant, Hello
OUTPUT: saved
```

`m2` is a new id, `u1` is in `users`, `assistant` is allowed, and there is content.

### Example 2

```text
INPUT:  m2, nobody, user, Hi
OUTPUT: error
```

There is no user `nobody` in `users`, so `REFERENCES users(id)` refuses the row.

### Example 3

```text
INPUT:  m2, u1, system, Hi
OUTPUT: error
```

`system` is not `'user'` or `'assistant'`, so the `CHECK` refuses the row.

### Example 4

```text
INPUT:  m1, u1, user, Hi
OUTPUT: error
```

`m1` is already in the table, so `PRIMARY KEY` refuses a second `m1`. Any missing value (`null` as id, user, role or content) is refused too.

## See your logs

Open `task3.ts` and press **F5**. It creates the tables, saves the row m1, then Example 1, and prints the table, or the error the database gave.
