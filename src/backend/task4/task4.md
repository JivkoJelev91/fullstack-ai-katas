# Count the Messages

**Task ID:** BACKEND-004 · **File:** `src/backend/task4/task4.ts` · **Tests:** `npm run test:backend:4` · **Try:** F5 or `npm run try:backend:4`

## REQUIREMENT

The sidebar of a chat app shows the user's conversations and how many messages each has. Write `listConversations(db, userId)`: with one SQL query, return `{ title, messages }` for every conversation of `userId`, sorted by `title`. A conversation without messages is there too, with `messages: 0`.

The tables (the tests create them): `conversations(id, user_id, title)` and `messages(id, conversation_id, role, content)`; `messages.conversation_id` is the `id` of its conversation.

Run the query with `const result = await db.query(sql, [userId])`: `$1` in the SQL is `userId`, and the rows are in `result.rows`. You need `LEFT JOIN messages ON ...` (it keeps a conversation without messages), `GROUP BY conversations.id`, `COUNT(messages.id)::int AS messages` (`::int` makes it a number) and `ORDER BY title`.

## Example 1

```text
INPUT:  db     = conversations: c1 (user u1, "Trip"), c2 (user u1, "Empty"), c3 (user u2, "Bob")
                 messages:      2 in c1
        userId = "u1"
OUTPUT: [ { title: "Empty", messages: 0 }, { title: "Trip", messages: 2 } ]
```

**Explanation:** c3 belongs to `u2`, so it is not there. "Empty" has no messages but stays, with 0.

## Example 2

```text
INPUT:  db     = conversations: c1 (user u1, "Work"), c2 (user u1, "Art"), c3 (user u1, "Music")
                 messages:      1 in c1, 2 in c2
        userId = "u1"
OUTPUT: [ { title: "Art", messages: 2 }, { title: "Music", messages: 0 }, { title: "Work", messages: 1 } ]
```

**Explanation:** sorted by title: Art, Music, Work.

## Example 3

```text
INPUT:  db     = conversations: c1 (user u1, "Trip")
                 messages:      1 in c1
        userId = "u2"
OUTPUT: []
```

**Explanation:** `u2` has no conversations.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:backend:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:4 2`.
