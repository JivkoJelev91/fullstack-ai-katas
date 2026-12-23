# Who Never Wrote

**Task ID:** BACKEND-027 · **File:** `src/backend/task27/task27.ts` · **Tests:** `npm run test:backend:27` · **Try:** F5 or `npm run try:backend:27`

## REQUIREMENT

The app wants to send a "say hi" e-mail to users who never started a conversation. Write `silentUsers(db)`: return the `id` of every user without a conversation, sorted from A to Z.

The tables (the tests create them): `users(id, email)` and `conversations(id, user_id, title)`; `conversations.user_id` is the `id` of the user it belongs to.

`users LEFT JOIN conversations ON ...` keeps every user. A user without conversations gets one row, in which the columns of `conversations` are `NULL`. You check for `NULL` with `IS NULL`; `= NULL` is never true.

## Example 1

```text
INPUT:  db = users: u1, u2
             conversations: c1 (user u1)
OUTPUT: ["u2"]
```

**Explanation:** u1 has c1. u2 has none, so in its row `conversations.id` is `NULL`.

## Example 2

```text
INPUT:  db = users: u1, u2
             conversations: c1 (user u2), c2 (user u2), c3 (user u2)
OUTPUT: ["u1"]
```

**Explanation:** u2 has three conversations, u1 has none.

## Example 3

```text
INPUT:  db = users: u1, u2, u0
             conversations: c1 (user u1)
OUTPUT: ["u0", "u2"]
```

**Explanation:** u0 and u2 have none; sorted, u0 comes first.

## Example 4

```text
INPUT:  db = users: u1, u2
             conversations: c1 (user u1), c2 (user u2)
OUTPUT: []
```

**Explanation:** everybody has a conversation.

## See your logs

Put `console.log` anywhere in `task27.ts`, then run `npm run try:backend:27` (or open `task27.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:27 2`.
