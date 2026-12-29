# Create a Table

**Task ID:** BACKEND-003 · **File:** `src/backend/task3/task3.ts` · **Tests:** `npm run test:backend:3` · **Try:** F5 or `npm run try:backend:3`

## REQUIREMENT

A chat app saves its messages in a database. When the code has a bug, it can try to save a bad message, for example one without text. A table can have rules, and then the database itself refuses the bad row.

The function `saveMessages(db, rows)` creates the table `messages`, saves every row of `rows` in it and returns the whole table. Saving and returning are ready in the starter. **You write only the SQL that creates the table**, in `createTable`.

The table `messages` has four columns, all of type `TEXT`:

| Column | Rule |
| --- | --- |
| `id` | the primary key: two messages can't have the same `id` |
| `user_id` | required, and must be an `id` in the table `users` |
| `role` | required, and only `'user'` or `'assistant'` |
| `content` | required |

The starter has a whole example with another table, `books`, with every rule you need. When a row breaks a rule, the database throws the error and `saveMessages` throws it too: you don't write an `if` or the text of the error.

## Example 1

```text
DATABASE before the call:
  users = [ { id: "u1" } ]

INPUT:  rows = [ { id: "m1", user_id: "u1", role: "user", content: "Hi" },
                 { id: "m2", user_id: "u1", role: "assistant", content: "Hello" } ]
OUTPUT: [ { id: "m1", user_id: "u1", role: "user", content: "Hi" },
          { id: "m2", user_id: "u1", role: "assistant", content: "Hello" } ]
```

**Explanation:** both rows keep all the rules, so both are saved.

## Example 2

```text
DATABASE before the call:
  users = [ { id: "u1" } ]

INPUT:  rows = [ { id: "m1", user_id: "nobody", role: "user", content: "Where is my order?" } ]
OUTPUT: throws Error('insert or update on table "messages" violates foreign key constraint "messages_user_id_fkey"')
```

**Explanation:** there is no user with the id `nobody`.

## Example 3

```text
DATABASE before the call:
  users = [ { id: "u1" } ]

INPUT:  rows = [ { id: "m1", user_id: "u1", role: "system", content: "Be short" } ]
OUTPUT: throws Error('new row for relation "messages" violates check constraint "messages_role_check"')
```

**Explanation:** `system` is not `user` or `assistant`.

## Example 4

```text
DATABASE before the call:
  users = [ { id: "u1" } ]

INPUT:  rows = [ { id: "m1", user_id: "u1", role: "user", content: "Good morning" },
                 { id: "m1", user_id: "u1", role: "user", content: "Good night" } ]
OUTPUT: throws Error('duplicate key value violates unique constraint "messages_pkey"')
```

**Explanation:** the second row has the same `id` as the first one.

## Example 5

```text
DATABASE before the call:
  users = [ { id: "u1" } ]

INPUT:  rows = [ { id: "m1", user_id: "u1", role: "assistant", content: null } ]
OUTPUT: throws Error('null value in column "content" of relation "messages" violates not-null constraint')
```

**Explanation:** `content` is required, and `null` means there is no value.

## See your logs

Put `console.log` anywhere in `saveMessages`, for example `console.log(result.rows)` before the `return`, then run `npm run try:backend:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:3 2`.
