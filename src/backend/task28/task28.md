# Messages per Day

**Task ID:** BACKEND-028 · **File:** `src/backend/task28/task28.ts` · **Tests:** `npm run test:backend:28` · **Try:** F5 or `npm run try:backend:28`

## REQUIREMENT

A dashboard shows a bar for every day. Write `messagesPerDay(db, chatId)`: return `{ day, count }` for every day on which chat `chatId` has messages, oldest day first. Days without messages are not there; no messages → `[]`. `to_char(sent_at, 'YYYY-MM-DD') AS day` turns a time into its day, `GROUP BY` + `COUNT(*)::int` counts; `$1` is `chatId`. The table: `messages(id, chat_id, content, sent_at)`.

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
INPUT:  db = same as Example 1, chatId = "nobody"
OUTPUT: []
```

## See your logs

Put `console.log` anywhere in `task28.ts`, then run `npm run try:backend:28` (or open `task28.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:28 2`.
