# Create a Table

**Task ID:** BACKEND-003 · **File:** `src/backend/task3/task3.ts` · **Tests:** `npm run test:backend:3` · **Try:** F5 or `npm run try:backend:3`

## REQUIREMENT

In `createMessages`, write the SQL that creates the table `messages`. Its rules refuse bad rows, so bad data can't be saved even when the code has a bug:

| Column | Type | Rule | SQL for the rule |
| --- | --- | --- | --- |
| `id` | `TEXT` | every row has its own id | `PRIMARY KEY` |
| `user_id` | `TEXT` | required, an `id` in `users` | `NOT NULL REFERENCES users(id)` |
| `role` | `TEXT` | required, only `'user'` or `'assistant'` | `NOT NULL CHECK (role IN ('user', 'assistant'))` |
| `content` | `TEXT` | required | `NOT NULL` |

The table `users` is in the starter with one user, `u1`. Each example runs your SQL, inserts the row `{ id: "m1", user_id: "u1", role: "user", content: "Hi" }`, then inserts `row`. OUTPUT is the whole table after that, or "the INSERT throws" when a rule refuses `row`.

## Example 1

```text
INPUT:  row = { id: "m2", user_id: "u1", role: "assistant", content: "Hello" }
OUTPUT: messages = [ { id: "m1", user_id: "u1", role: "user", content: "Hi" },
                   { id: "m2", user_id: "u1", role: "assistant", content: "Hello" } ]
```

**Explanation:** new id, `u1` exists, `assistant` is allowed, there is content.

## Example 2

```text
INPUT:  row = { id: "m2", user_id: "nobody", role: "user", content: "Hi" }
OUTPUT: the INSERT throws
```

**Explanation:** there is no user `nobody`, so `REFERENCES` refuses it.

## Example 3

```text
INPUT:  row = { id: "m2", user_id: "u1", role: "system", content: "Hi" }
OUTPUT: the INSERT throws
```

**Explanation:** `system` is not allowed by the `CHECK`.

## Example 4

```text
INPUT:  row = { id: "m1", user_id: "u1", role: "user", content: "Hi" }
OUTPUT: the INSERT throws
```

**Explanation:** `m1` already exists, and `PRIMARY KEY` allows every id only once.

## Example 5

```text
INPUT:  row = { id: "m2", user_id: "u1", role: "user", content: null }
OUTPUT: the INSERT throws
```

**Explanation:** `content` is required, and `NOT NULL` refuses `null`.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:backend:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:3 2`.
