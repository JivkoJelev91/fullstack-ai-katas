# Load More Messages

**Task ID:** BACKEND-005 · **File:** `src/backend/task5/task5.ts` · **Tests:** `npm run test:backend:5`

## REQUIREMENT

A long chat is loaded in parts: "I have everything up to number 2, give me the next ones". Write `messagesAfter(db, conversationId, after, limit)`: return `seq` and `content` of the messages of this conversation with `seq` bigger than `after`, sorted by `seq`, at most `limit` of them (`ORDER BY`, `LIMIT`).

The table `messages` in every example:

| seq | conversation_id | content |
| --- | --- | --- |
| 1 | c1 | one |
| 2 | c1 | two |
| 3 | c1 | three |
| 4 | c2 | other |

## Example 1

```text
INPUT:  db = the table messages above, conversationId = "c1", after = 0, limit = 2
OUTPUT: [ { seq: 1, content: "one" }, { seq: 2, content: "two" } ]
```

**Explanation:** the first 2 messages of c1.

## Example 2

```text
INPUT:  db = the table messages above, conversationId = "c1", after = 2, limit = 2
OUTPUT: [ { seq: 3, content: "three" } ]
```

**Explanation:** only one message of c1 is after 2; seq 4 belongs to c2.
