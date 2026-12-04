# Rate Limiting

**Task ID:** BACKEND-011 · **Level:** 1 · **File:** `src/backend/task11/task11.ts` · **Tests:** `npm run test:backend:11`

Every call to a model costs money, so one user may send only a few requests per minute.

## createLimiter(limit)

**REQUIREMENT:** `allow(userId, now)` returns `true` when the user may send a request. `now` is the time in seconds.

1. The user's first request starts a minute and counts as 1.
2. Every next request in the same minute adds 1. Return `true` while the count is at most `limit`, otherwise `false`.
3. 60 seconds after the start, the next request starts a new minute.

Every user has their own minute and count.

**INPUT and OUTPUT:** `const limiter = createLimiter(2)`

| Call | OUTPUT | Why |
| --- | --- | --- |
| `limiter.allow("ann", 0)` | `true` | 1 of 2 |
| `limiter.allow("ann", 10)` | `true` | 2 of 2 |
| `limiter.allow("ann", 20)` | `false` | too many |
| `limiter.allow("bob", 20)` | `true` | Bob's first |
| `limiter.allow("ann", 60)` | `true` | a new minute |
