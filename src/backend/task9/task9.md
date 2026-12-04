# User Isolation

**Task ID:** BACKEND-009 · **Level:** 1 · **File:** `src/backend/task9/task9.ts` · **Tests:** `npm run test:backend:9`

One user must never read another user's data. The routes are done, but they need your function to find a conversation safely.

## Explanation

If you look only for the id, user `u1` can type the id of `u2`'s conversation and read it. This is one of the most common security bugs.

For `u1`, a conversation of `u2` must look the same as one that doesn't exist.

## findMine(conversations, id, userId)

**REQUIREMENT:** Return the conversation with this `id`, but only if it belongs to `userId`. Otherwise return `undefined`.

The conversations:

| id | userId | title |
| --- | --- | --- |
| c1 | u1 | Trip |
| c3 | u2 | Bob's notes |

| INPUT | OUTPUT |
| --- | --- |
| `findMine(conversations, "c1", "u1")` | `{ id: "c1", userId: "u1", title: "Trip" }` |
| `findMine(conversations, "c3", "u1")` | `undefined` (it belongs to `u2`) |
| `findMine(conversations, "xyz", "u1")` | `undefined` |
