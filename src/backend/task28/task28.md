# Messages per Day

**Task ID:** BACKEND-028 · **File:** `src/backend/task28/task28.ts` · **Tests:** `npm run test:backend:28` · **Try:** F5 or `npm run try:backend:28`

## REQUIREMENT

A dashboard shows a bar for every day. Write `messagesPerDay(db, chatId)`: return `{ day, count }` for every day on which chat `chatId` has messages, the oldest day first. `count` is a number. A day without messages is not in the list, so a chat without messages gives `[]`.

The table: `messages(id, chat_id, content, sent_at)`; in the examples a row is `id chat_id content sent_at`.

What you need in SQL: `to_char(sent_at, 'YYYY-MM-DD')` turns a time into its day (`2026-12-01 09:15:00` → `"2026-12-01"`). `GROUP BY` makes one row per day, and `COUNT(*)` counts the rows of that day; `::int` after it makes the count a number. Run it with `db.query(sql, [chatId])`: `$1` in the SQL is `chatId`.

## Example 1

```text
INPUT:  db     = messages:
                 1 c1 "Hi"             2026-12-01 09:15:00
                 2 c1 "Are you there?" 2026-12-01 23:59:00
                 3 c2 "Other chat"     2026-12-01 10:00:00
                 4 c1 "Thanks!"        2026-12-03 08:00:00
                 5 c1 "Bye"            2026-12-03 08:01:00
                 6 c1 "One more"       2026-12-03 20:00:00
        chatId = "c1"
OUTPUT: [ { day: "2026-12-01", count: 2 }, { day: "2026-12-03", count: 3 } ]
```

**Explanation:** message 3 is c2's; 2026-12-02 has no messages, so it is not there.

## Example 2

```text
INPUT:  db = the table of Example 1, chatId = "c2"
OUTPUT: [ { day: "2026-12-01", count: 1 } ]
```

**Explanation:** c2 has only message 3.

## Example 3

```text
INPUT:  db = the table of Example 1, chatId = "nobody"
OUTPUT: []
```

**Explanation:** no message has chat "nobody".

## Example 4

```text
INPUT:  db     = messages:
                 1 c1 "c" 2027-01-02 10:00:00
                 2 c1 "a" 2026-12-31 10:00:00
                 3 c1 "b" 2027-01-01 00:00:00
                 4 c1 "d" 2027-01-02 11:00:00
        chatId = "c1"
OUTPUT: [ { day: "2026-12-31", count: 1 }, { day: "2027-01-01", count: 1 }, { day: "2027-01-02", count: 2 } ]
```

**Explanation:** the messages were saved in another order, but the days are sorted, the oldest first.

## See your logs

Put `console.log` anywhere in `task28.ts`, then run `npm run try:backend:28` (or open `task28.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:28 2`.
