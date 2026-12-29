# Count the Messages

**Task ID:** BACKEND-004 · **File:** `src/backend/task4/task4.ts` · **Tests:** `npm run test:backend:4` · **Try:** F5 or `npm run try:backend:4`

## REQUIREMENT

The sidebar of a chat app shows the user's conversations and how many messages each has. Write `listConversations(db, userId)`: with one SQL query, return `{ title, messages }` for every conversation of `userId`, sorted by `title`. A conversation without messages is there too, with `messages: 0`.

The tables (the tests create them): `conversations(id, user_id, title)` and `messages(id, conversation_id, role, content)`; `messages.conversation_id` is the `id` of its conversation.

Run the query with `const result = await db.query(sql, [userId])`: `$1` in the SQL is `userId`, and the rows are in `result.rows`. You need `LEFT JOIN messages ON ...` (it keeps a conversation without messages), `GROUP BY conversations.id`, `COUNT(messages.id)::int AS messages` (`::int` makes it a number) and `ORDER BY title`.

## Example 1

```text
DATABASE before the call:
  conversations = [ { id: "c1", user_id: "u1", title: "Trip" },
                    { id: "c2", user_id: "u1", title: "Empty" },
                    { id: "c3", user_id: "u2", title: "Bob" } ]
  messages = [ { id: "c1-m1", conversation_id: "c1" },
               { id: "c1-m2", conversation_id: "c1" } ]

INPUT:  userId = "u1"
OUTPUT: [ { title: "Empty", messages: 0 }, { title: "Trip", messages: 2 } ]
```

**Explanation:** c3 belongs to `u2`, so it is not there. "Empty" has no messages but stays, with 0.

## Example 2

```text
DATABASE before the call:
  conversations = [ { id: "c1", user_id: "u1", title: "Work" },
                    { id: "c2", user_id: "u1", title: "Art" },
                    { id: "c3", user_id: "u1", title: "Music" } ]
  messages = [ { id: "c1-m1", conversation_id: "c1" },
               { id: "c2-m1", conversation_id: "c2" },
               { id: "c2-m2", conversation_id: "c2" } ]

INPUT:  userId = "u1"
OUTPUT: [ { title: "Art", messages: 2 }, { title: "Music", messages: 0 }, { title: "Work", messages: 1 } ]
```

**Explanation:** sorted by title: Art, Music, Work.

## Example 3

```text
DATABASE before the call:
  conversations = [ { id: "c1", user_id: "u1", title: "Trip" } ]
  messages = [ { id: "c1-m1", conversation_id: "c1" } ]

INPUT:  userId = "u2"
OUTPUT: []
```

**Explanation:** `u2` has no conversations.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:backend:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:4 2`.
