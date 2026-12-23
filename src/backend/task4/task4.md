# Count the Messages

**Task ID:** BACKEND-004 · **File:** `src/backend/task4/task4.ts` · **Tests:** `npm run test:backend:4` · **Try:** F5 or `npm run try:backend:4`

## REQUIREMENT

Write `listConversations(db, userId)`: with one SQL query, return the conversations of `userId`, each with its `title` and how many `messages` it has, sorted by `title`. A conversation without messages is there too, with `0`. Run it with `db.query(sql, [userId])` (`$1` in the SQL is `userId`); the rows are in `result.rows`. You need `LEFT JOIN messages ON ...` (keeps conversations without messages), `GROUP BY conversations.id`, `COUNT(messages.id)::int` and `ORDER BY title`.

## Example 1

```text
INPUT:  db     = conversations: c1 (u1, "Trip"), c2 (u1, "Empty"), c3 (u2, "Bob")
                 messages:      c1-m1 (in c1), c1-m2 (in c1)
        userId = "u1"
OUTPUT: [ { title: "Empty", messages: 0 }, { title: "Trip", messages: 2 } ]
```

**Explanation:** c3 is `u2`'s, so it is not there. "Empty" has no messages but stays, with 0, thanks to `LEFT JOIN`.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:backend:4` (or open `task4.ts` and press **F5**). It calls `listConversations` once, with Example 1, and shows only your `console.log`.
