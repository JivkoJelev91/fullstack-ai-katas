# Last Message of Every Chat

**Task ID:** BACKEND-029 · **File:** `src/backend/task29/task29.ts` · **Tests:** `npm run test:backend:29` · **Try:** F5 or `npm run try:backend:29`

## REQUIREMENT

The chat list shows the newest message of every chat, newest chat on top. Write `lastMessages(db)`: return `{ chatId, content }` for every chat: its message with the latest `sent_at` (same time → bigger `id` is newer), sorted by that time, newest first. No messages → `[]`. `SELECT DISTINCT ON (chat_id)` keeps the first row of every chat by `ORDER BY chat_id, ...`; to sort the result by time, wrap it: `SELECT ... FROM (<query>) AS last ORDER BY ...`. `AS "chatId"` keeps the capital letter.

## Example 1

```text
INPUT:  db = messages:
             1 work "Meeting at 10?"     2026-12-01 09:00:00
             2 home "Buy bread"          2026-12-01 12:00:00
             3 work "Yes, see you"       2026-12-01 09:05:00
             4 trip "Tickets are booked" 2026-11-20 18:00:00
             5 home "And milk"           2026-12-01 12:00:00
OUTPUT: [ { chatId: "home", content: "And milk" },
          { chatId: "work", content: "Yes, see you" },
          { chatId: "trip", content: "Tickets are booked" } ]
```

**Explanation:** home has two messages at 12:00; id 5 is bigger, so "And milk". home is first because 12:00 is the newest time.

## Example 2

```text
INPUT:  db = messages: (none)
OUTPUT: []
```

## See your logs

Put `console.log` anywhere in `task29.ts`, then run `npm run try:backend:29` (or open `task29.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:29 2`.
