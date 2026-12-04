# Who Never Wrote

**Task ID:** BACKEND-027 · **Level:** 2 · **File:** `src/backend/task27/task27.ts` · **Tests:** `npm run test:backend:27`

Find the users who have no conversations. In BACKEND-004 you saw that `LEFT JOIN` keeps the rows that have no pair. The missing part is `NULL`.

## Explanation

When a user has no conversation, `LEFT JOIN` still keeps the user, and all columns of the conversation are `NULL`. In SQL you check this with `IS NULL`, not with `= NULL`.

## silentUsers(db)

**REQUIREMENT:** Return the `id` of every user without a conversation, sorted.

**INPUT:**

| users: id | | conversations: id | user_id |
| --- | --- | --- | --- |
| u1 | | c1 | u1 |
| u2 | | | |

**OUTPUT:** `["u2"]`
