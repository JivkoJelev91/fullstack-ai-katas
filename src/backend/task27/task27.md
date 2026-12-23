# Who Never Wrote

**Task ID:** BACKEND-027 · **File:** `src/backend/task27/task27.ts` · **Tests:** `npm run test:backend:27`

## REQUIREMENT

Write `silentUsers(db)`: return the `id` of every user without a conversation, sorted. With `LEFT JOIN` a user without conversations stays, and the conversation's columns are `NULL`; check that with `IS NULL` (not `= NULL`).

## Example 1

```text
INPUT:  db = users: u1, u2;  conversations: c1 (user_id u1)
OUTPUT: ["u2"]
```

**Explanation:** u1 has c1; u2 has nothing, so its conversation columns are `NULL`.
