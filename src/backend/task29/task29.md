# Last Message of Every Chat

**Task ID:** BACKEND-029 · **Level:** 2 · **File:** `src/backend/task29/task29.ts` · **Tests:** `npm run test:backend:29`

The list of chats on the left of every chat app shows the **last** message under every chat, and the chat with the newest message is at the top. For that you need one row per chat: not all of its messages, only the newest one.

## Explanation

The tests create this table for you:

```sql
CREATE TABLE messages (
  id      SERIAL PRIMARY KEY,
  chat_id TEXT NOT NULL,
  content TEXT NOT NULL,
  sent_at TIMESTAMP NOT NULL
);
```

`SELECT DISTINCT ON (chat_id) ...` keeps only **the first row of every chat**. Which row is first is decided by `ORDER BY`, which must start with the same column: `ORDER BY chat_id, ...`, and after it the order inside one chat. To get the newest, sort the time with `DESC` (newest first).

`DISTINCT ON` needs `ORDER BY chat_id` first, so you can't sort the result by time in the same query. Put the query in brackets and sort it from outside: `SELECT ... FROM ( <the query> ) AS last ORDER BY ...`.

`AS "chatId"` names a column in the result. With quotes the name keeps its capital letter.

## lastMessages(db)

**REQUIREMENT:** Return one row `{ chatId, content }` for every chat that has messages: its newest message (the latest `sent_at`).

- If two messages of one chat have the same `sent_at`, the one with the bigger `id` is newer.
- Sort the rows by the time of their message, the newest first.
- No messages → `[]`.

**INPUT:**

| id | chat_id | content | sent_at |
| --- | --- | --- | --- |
| 1 | work | Meeting at 10? | 2026-12-01 09:00:00 |
| 2 | home | Buy bread | 2026-12-01 12:00:00 |
| 3 | work | Yes, see you | 2026-12-01 09:05:00 |
| 4 | trip | Tickets are booked | 2026-11-20 18:00:00 |
| 5 | home | And milk | 2026-12-01 12:00:00 |

**OUTPUT:**

```ts
[ { chatId: "home", content: "And milk" },
  { chatId: "work", content: "Yes, see you" },
  { chatId: "trip", content: "Tickets are booked" } ]
```

`home` has two messages at 12:00: `And milk` has the bigger id (5), so it is the newer one. `home` is first because 12:00 is the newest time.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:backend:29`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:backend:29`, your logs are under every test, in the lines that start with `LOG:`.
