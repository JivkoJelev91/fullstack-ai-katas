# Load More Messages

**Task ID:** BACKEND-005 · **File:** `src/backend/task5/task5.ts` · **Tests:** `npm run test:backend:5` · **Try:** F5 or `npm run try:backend:5`

## REQUIREMENT

A long chat is loaded in parts: the app says "I have everything up to number 2, give me the next ones". Write `messagesAfter(db, conversationId, after, limit)`: return `{ seq, content }` of the messages of conversation `conversationId` whose `seq` is bigger than `after`, sorted by `seq`, at most `limit` of them. `seq` is the number of the message: 1, 2, 3... in the order they were saved.

Use `ORDER BY` for the order and `LIMIT` for "at most". The values go in as `$1, $2, $3` (see the starter).

The table: `messages(seq, conversation_id, content)`.

## Example 1

```text
DATABASE before the call:
  messages = [ { seq: 1, conversation_id: "c1", content: "one" },
               { seq: 2, conversation_id: "c1", content: "two" },
               { seq: 3, conversation_id: "c1", content: "three" },
               { seq: 4, conversation_id: "c2", content: "other" } ]

INPUT:  conversationId = "c1", after = 0, limit = 2
OUTPUT: [ { seq: 1, content: "one" }, { seq: 2, content: "two" } ]
```

**Explanation:** c1 has 3 messages after 0, but `limit` is 2.

## Example 2

```text
DATABASE before the call:
  messages = [ { seq: 1, conversation_id: "c1", content: "one" },
               { seq: 2, conversation_id: "c1", content: "two" },
               { seq: 3, conversation_id: "c1", content: "three" },
               { seq: 4, conversation_id: "c2", content: "other" } ]

INPUT:  conversationId = "c1", after = 2, limit = 2
OUTPUT: [ { seq: 3, content: "three" } ]
```

**Explanation:** only seq 3 of c1 is after 2; seq 4 belongs to c2.

## Example 3

```text
DATABASE before the call:
  messages = [ { seq: 1, conversation_id: "c1", content: "one" },
               { seq: 2, conversation_id: "c1", content: "two" },
               { seq: 3, conversation_id: "c1", content: "three" },
               { seq: 4, conversation_id: "c2", content: "other" } ]

INPUT:  conversationId = "c2", after = 0, limit = 5
OUTPUT: [ { seq: 4, content: "other" } ]
```

**Explanation:** c2 has one message.

## Example 4

```text
DATABASE before the call:
  messages = [ { seq: 1, conversation_id: "c1", content: "one" },
               { seq: 2, conversation_id: "c1", content: "two" },
               { seq: 3, conversation_id: "c1", content: "three" },
               { seq: 4, conversation_id: "c2", content: "other" } ]

INPUT:  conversationId = "c1", after = 3, limit = 5
OUTPUT: []
```

**Explanation:** the app already has everything of c1.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:backend:5` (or open `task5.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:5 2`.
