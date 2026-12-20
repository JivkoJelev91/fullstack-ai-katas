# Rate Limiting

**Task ID:** BACKEND-011 · **File:** `src/backend/task11/task11.ts` · **Tests:** `npm run test:backend:11`

## REQUIREMENT

Every model call costs money, so a user may send only `limit` requests per minute. Write `createLimiter(limit)` that returns `{ allow(userId, now) }` (`now` in seconds). A user's first request starts their minute and counts 1; every next one in that minute adds 1; return `true` while the count is at most `limit`. 60 seconds after the start, the next request starts a new minute. Every user has their own minute and count.

## Example 1

```text
INPUT:  limiter = createLimiter(2)
        allow("ann", 0), allow("ann", 10), allow("ann", 20), allow("bob", 20), allow("ann", 60)
OUTPUT: true, true, false, true, true
```

**Explanation:** Ann: 1 of 2, 2 of 2, too many. Bob has his own count. At 60 Ann's new minute starts.
