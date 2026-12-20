# Count the Messages

**Task ID:** BACKEND-004 · **File:** `src/backend/task4/task4.ts` · **Tests:** `npm run test:backend:4` · **Try:** F5 or `npm run try:backend:4`

## REQUIREMENT

Write `listConversations(db, userId)`. With **one** SQL query, return the conversations of `userId`, each with its `title` and how many `messages` it has, sorted by `title`. A conversation without messages is in the list too, with `0`.

Run the query with `db.query(sql, [userId])`; the rows are in `result.rows`. `$1` in the SQL is where `userId` goes (the value is sent separately, so a user can't send SQL).

SQL you need:

| SQL | What it does |
| --- | --- |
| `LEFT JOIN messages ON ...` | adds the messages of every conversation, and keeps a conversation that has none |
| `GROUP BY conversations.id` | makes one row per conversation |
| `COUNT(messages.id)::int` | how many messages are in that row, as a number |
| `ORDER BY title` | sorts by title |

## INPUT

`db`: the database; you only call `db.query`. `userId`: the user, for example `"u1"`.

## OUTPUT

`[{ title, messages }]`, sorted by `title`.

## EXPLANATION

### Example

```text
INPUT:  userId = "u1", and the database has:
        conversations: c1 (u1, "Trip"), c2 (u1, "Empty"), c3 (u2, "Bob")
        messages:      c1-m1 (in c1), c1-m2 (in c1)
OUTPUT: [ { title: "Empty", messages: 0 }, { title: "Trip", messages: 2 } ]
```

`c3` belongs to `u2`, so it is not in the list. `Trip` has 2 messages. `Empty` has none, and it is still in the list because of `LEFT JOIN`, with `0`. `"Empty"` comes before `"Trip"` by title.

## See your logs

Open `task4.ts` and press **F5**. It calls `listConversations` once, with the example above, and shows only your `console.log`.
