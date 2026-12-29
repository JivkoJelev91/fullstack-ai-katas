# Last Message of Every Chat

**Task ID:** BACKEND-029 · **File:** `src/backend/task29/task29.ts` · **Tests:** `npm run test:backend:29` · **Try:** F5 or `npm run try:backend:29`

## REQUIREMENT

The chat list shows every chat with its newest message, the chat with the newest message on top. Write `lastMessages(db)`: return `{ chatId, content }` for every chat.

- `content` is the chat's message with the latest `sent_at`. Two messages with the same `sent_at`: the one with the bigger `id` is newer (it was saved later).
- The chats are sorted by the time of their newest message, the newest first.
- No messages → `[]`.

The table: `messages(id, chat_id, content, sent_at)`.

What you need in SQL: `SELECT DISTINCT ON (chat_id) ...` keeps only the first row of every chat, and which row is first is decided by its `ORDER BY`, which must start with `chat_id`. That `ORDER BY` can't also sort the chats by time, so put this query in brackets and sort it from outside: `SELECT ... FROM ( <the DISTINCT ON query> ) AS last ORDER BY ...`. `AS "chatId"` (with the quotes) keeps the capital `I` in the name.

## Example 1

```text
INPUT:  messages = [ { id: 1, chat_id: "work", content: "Meeting at 10?", sent_at: "2026-12-01 09:00:00" },
                     { id: 2, chat_id: "home", content: "Buy bread", sent_at: "2026-12-01 12:00:00" },
                     { id: 3, chat_id: "work", content: "Yes, see you", sent_at: "2026-12-01 09:05:00" },
                     { id: 4, chat_id: "trip", content: "Tickets are booked", sent_at: "2026-11-20 18:00:00" },
                     { id: 5, chat_id: "home", content: "And milk", sent_at: "2026-12-01 12:00:00" } ]
OUTPUT: [ { chatId: "home", content: "And milk" },
          { chatId: "work", content: "Yes, see you" },
          { chatId: "trip", content: "Tickets are booked" } ]
```

**Explanation:** home has two messages at 12:00; id 5 is bigger, so "And milk". home is first because 12:00 is the newest time, then work (09:05), then trip (November).

## Example 2

```text
INPUT:  messages = []
OUTPUT: []
```

**Explanation:** there are no messages, so there are no chats to show.

## Example 3

```text
INPUT:  messages = [ { id: 1, chat_id: "a", content: "first", sent_at: "2026-06-01 10:00:00" },
                     { id: 2, chat_id: "a", content: "second", sent_at: "2026-06-01 10:00:00" },
                     { id: 3, chat_id: "a", content: "third", sent_at: "2026-06-01 10:00:00" } ]
OUTPUT: [ { chatId: "a", content: "third" } ]
```

**Explanation:** all three have the same time, so the biggest `id` wins.

## Example 4

```text
INPUT:  messages = [ { id: 1, chat_id: "zoo", content: "z", sent_at: "2026-01-03 00:00:00" },
                     { id: 2, chat_id: "apple", content: "a2", sent_at: "2026-01-04 00:00:00" },
                     { id: 3, chat_id: "mango", content: "m", sent_at: "2026-01-02 00:00:00" },
                     { id: 4, chat_id: "apple", content: "a", sent_at: "2026-01-01 00:00:00" } ]
OUTPUT: [ { chatId: "apple", content: "a2" },
          { chatId: "zoo", content: "z" },
          { chatId: "mango", content: "m" } ]
```

**Explanation:** "a" was saved last, but "a2" has the later time, so it is apple's newest. The chats are sorted by time (04, 03, 02), not by name.

## See your logs

Put `console.log` anywhere in `task29.ts`, then run `npm run try:backend:29` (or open `task29.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:29 2`.
