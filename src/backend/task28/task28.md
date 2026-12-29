# Messages per Day

**Task ID:** BACKEND-028 · **File:** `src/backend/task28/task28.ts` · **Tests:** `npm run test:backend:28` · **Try:** F5 or `npm run try:backend:28`

## REQUIREMENT

A dashboard shows a bar for every day. Write `messagesPerDay(db, chatId)`: return `{ day, count }` for every day on which chat `chatId` has messages, the oldest day first. `count` is a number. A day without messages is not in the list, so a chat without messages gives `[]`.

The table: `messages(id, chat_id, content, sent_at)`.

What you need in SQL: `to_char(sent_at, 'YYYY-MM-DD')` turns a time into its day (`2026-12-01 09:15:00` → `"2026-12-01"`). `GROUP BY` makes one row per day, and `COUNT(*)` counts the rows of that day; `::int` after it makes the count a number. Run it with `db.query(sql, [chatId])`: `$1` in the SQL is `chatId`.

## Example 1

```text
DATABASE before the call:
  messages = [ { id: 1, chat_id: "c1", content: "Hi", sent_at: "2026-12-01 09:15:00" },
               { id: 2, chat_id: "c1", content: "Are you there?", sent_at: "2026-12-01 23:59:00" },
               { id: 3, chat_id: "c2", content: "Other chat", sent_at: "2026-12-01 10:00:00" },
               { id: 4, chat_id: "c1", content: "Thanks!", sent_at: "2026-12-03 08:00:00" },
               { id: 5, chat_id: "c1", content: "Bye", sent_at: "2026-12-03 08:01:00" },
               { id: 6, chat_id: "c1", content: "One more", sent_at: "2026-12-03 20:00:00" } ]

INPUT:  chatId = "c1"
OUTPUT: [ { day: "2026-12-01", count: 2 }, { day: "2026-12-03", count: 3 } ]
```

**Explanation:** message 3 is c2's; 2026-12-02 has no messages, so it is not there.

## Example 2

```text
DATABASE before the call:
  messages = [ { id: 1, chat_id: "c1", content: "Hi", sent_at: "2026-12-01 09:15:00" },
               { id: 2, chat_id: "c1", content: "Are you there?", sent_at: "2026-12-01 23:59:00" },
               { id: 3, chat_id: "c2", content: "Other chat", sent_at: "2026-12-01 10:00:00" },
               { id: 4, chat_id: "c1", content: "Thanks!", sent_at: "2026-12-03 08:00:00" },
               { id: 5, chat_id: "c1", content: "Bye", sent_at: "2026-12-03 08:01:00" },
               { id: 6, chat_id: "c1", content: "One more", sent_at: "2026-12-03 20:00:00" } ]

INPUT:  chatId = "c2"
OUTPUT: [ { day: "2026-12-01", count: 1 } ]
```

**Explanation:** c2 has only message 3.

## Example 3

```text
DATABASE before the call:
  messages = [ { id: 1, chat_id: "c1", content: "Hi", sent_at: "2026-12-01 09:15:00" },
               { id: 2, chat_id: "c1", content: "Are you there?", sent_at: "2026-12-01 23:59:00" },
               { id: 3, chat_id: "c2", content: "Other chat", sent_at: "2026-12-01 10:00:00" },
               { id: 4, chat_id: "c1", content: "Thanks!", sent_at: "2026-12-03 08:00:00" },
               { id: 5, chat_id: "c1", content: "Bye", sent_at: "2026-12-03 08:01:00" },
               { id: 6, chat_id: "c1", content: "One more", sent_at: "2026-12-03 20:00:00" } ]

INPUT:  chatId = "nobody"
OUTPUT: []
```

**Explanation:** no message has chat "nobody".

## Example 4

```text
DATABASE before the call:
  messages = [ { id: 1, chat_id: "c1", content: "c", sent_at: "2027-01-02 10:00:00" },
               { id: 2, chat_id: "c1", content: "a", sent_at: "2026-12-31 10:00:00" },
               { id: 3, chat_id: "c1", content: "b", sent_at: "2027-01-01 00:00:00" },
               { id: 4, chat_id: "c1", content: "d", sent_at: "2027-01-02 11:00:00" } ]

INPUT:  chatId = "c1"
OUTPUT: [ { day: "2026-12-31", count: 1 }, { day: "2027-01-01", count: 1 }, { day: "2027-01-02", count: 2 } ]
```

**Explanation:** the messages were saved in another order, but the days are sorted, the oldest first.

## See your logs

Put `console.log` anywhere in `task28.ts`, then run `npm run try:backend:28` (or open `task28.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:28 2`.
