# Load More Messages

**Task ID:** BACKEND-005 · **Level:** 1 · **File:** `src/backend/task5/task5.ts` · **Tests:** `npm run test:backend:5`

A long conversation is loaded in parts. The screen says "I have everything up to number 2, give me the next ones".

## Explanation

The client remembers the last message it has and asks for what comes after it. New messages don't move the old ones, so nothing is shown twice.

| What | What it does |
| --- | --- |
| `ORDER BY` | sorts the rows |
| `LIMIT` | the most rows you want |

## messagesAfter(db, conversationId, after, limit)

**REQUIREMENT:** Return the messages of this conversation with `seq` bigger than `after`, sorted by `seq`, at most `limit` of them. Return `seq` and `content`.

The table `messages`:

| seq | conversation_id | content |
| --- | --- | --- |
| 1 | c1 | one |
| 2 | c1 | two |
| 3 | c1 | three |
| 4 | c2 | other |

| INPUT | OUTPUT |
| --- | --- |
| `messagesAfter(db, "c1", 0, 2)` | `[{ seq: 1, content: "one" }, { seq: 2, content: "two" }]` |
| `messagesAfter(db, "c1", 2, 2)` | `[{ seq: 3, content: "three" }]` |
