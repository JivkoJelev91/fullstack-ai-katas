# Count the Messages

**Task ID:** BACKEND-004 · **Level:** 1 · **File:** `src/backend/task4/task4.ts` · **Tests:** `npm run test:backend:4`

One conversation has many messages. With `JOIN` you read both tables in one query.

## Explanation

| What | What it does |
| --- | --- |
| `LEFT JOIN ... ON ...` | adds the rows of a second table, and keeps a row that has no pair |
| `GROUP BY` | makes one row from many |
| `COUNT(column)::int` | how many rows are in the group, as a number |
| `$1` | the place of a value. The values are sent separately, so a user can't send SQL |

## listConversations(db, userId)

**REQUIREMENT:** Return the user's conversations with `title` and `messages` (how many), sorted by title.

**INPUT:** `listConversations(db, "u1")`

| conversations: id | user_id | title | | messages: id | conversation_id |
| --- | --- | --- | --- | --- | --- |
| c1 | u1 | Trip | | c1-m1 | c1 |
| c2 | u1 | Empty | | c1-m2 | c1 |
| c3 | u2 | Bob | | | |

**OUTPUT:**

```ts
[ { title: "Empty", messages: 0 }, { title: "Trip", messages: 2 } ]
```
