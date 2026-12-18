# Messages per Day

**Task ID:** BACKEND-028 · **Level:** 1 · **File:** `src/backend/task28/task28.ts` · **Tests:** `npm run test:backend:28`

A dashboard shows how much a chat was used: a bar for every day. The database has the exact time of every message, so you must turn the time into a **day** and count the messages of every day.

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

| What | What it does |
| --- | --- |
| `to_char(sent_at, 'YYYY-MM-DD')` | turns the time into the text of its day: `2026-12-01 18:30:00` → `'2026-12-01'` |
| `AS day` | gives the column the name `day` in the result |
| `GROUP BY` | makes one row from all rows with the same value |
| `COUNT(*)::int` | how many rows are in the group, as a number |
| `$1` | the place of a value. The values are sent separately, so a user can't send SQL |

## messagesPerDay(db, chatId)

**REQUIREMENT:** Return one row `{ day, count }` for every day on which the chat has messages, sorted by day, the oldest first. Only the messages of `chatId` count. A day without messages is not in the result. A chat without messages → `[]`.

**INPUT:** `messagesPerDay(db, "c1")`

| id | chat_id | content | sent_at |
| --- | --- | --- | --- |
| 1 | c1 | Hi | 2026-12-01 09:15:00 |
| 2 | c1 | Are you there? | 2026-12-01 23:59:00 |
| 3 | c2 | Other chat | 2026-12-01 10:00:00 |
| 4 | c1 | Thanks! | 2026-12-03 08:00:00 |
| 5 | c1 | Bye | 2026-12-03 08:01:00 |
| 6 | c1 | One more | 2026-12-03 20:00:00 |

**OUTPUT:**

```ts
[ { day: "2026-12-01", count: 2 }, { day: "2026-12-03", count: 3 } ]
```

The message of `c2` is not counted, and 2026-12-02 is not in the result, because `c1` has no messages on that day.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:backend:28`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:backend:28`, your logs are under every test, in the lines that start with `LOG:`.
