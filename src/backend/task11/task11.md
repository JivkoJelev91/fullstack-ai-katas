# Rate Limiting

**Task ID:** BACKEND-011 · **File:** `src/backend/task11/task11.ts` · **Tests:** `npm run test:backend:11` · **Try:** F5 or `npm run try:backend:11`

## REQUIREMENT

Every model call costs money, so a user may send only `limit` requests per minute. Write `createLimiter(limit)` that returns `{ allow(userId, now) }` (`now` in seconds):

- A user's first request starts their minute (at `now`) and counts 1; every next one in that minute adds 1.
- `allow` returns `true` while the count is at most `limit`, else `false`.
- At 60 seconds after the start or later, the next request starts a new minute, with count 1.
- Every user has their own minute and count.

Each example is a new limiter with this `limit` and a list of calls of `allow`, one after another. OUTPUT is what every call returned, in order.

## Example 1

```text
INPUT:  limit = 2
        calls = allow("ann", 0), allow("ann", 10), allow("ann", 20), allow("bob", 20), allow("ann", 60)
OUTPUT: [true, true, false, true, true]
```

**Explanation:** Ann: 1 of 2, 2 of 2, 3 is too many. Bob has his own count. At 60 Ann's new minute starts.

## Example 2

```text
INPUT:  limit = 1
        calls = allow("ann", 0), allow("ann", 59), allow("ann", 60)
OUTPUT: [true, false, true]
```

**Explanation:** second 59 is still the first minute; second 60 starts a new one.

## Example 3

```text
INPUT:  limit = 1
        calls = allow("ann", 30), allow("ann", 80), allow("ann", 90)
OUTPUT: [true, false, true]
```

**Explanation:** the minute starts with the first request, at 30, so it lasts until 90, not until 60.

## Example 4

```text
INPUT:  limit = 2
        calls = allow("ann", 0), allow("ann", 1), allow("ann", 2), allow("ann", 60), allow("ann", 61), allow("ann", 62)
OUTPUT: [true, true, false, true, true, false]
```

**Explanation:** the new minute has the whole limit again, and only the whole limit.

## Example 5

```text
INPUT:  limit = 1
        calls = allow("ann", 0), allow("ann", 0), allow("bob", 0), allow("eve", 0)
OUTPUT: [true, false, true, true]
```

**Explanation:** a limited user doesn't stop the others.

## Example 6

```text
INPUT:  limit = 3
        calls = allow("ann", 0), allow("ann", 1), allow("ann", 2), allow("ann", 3)
OUTPUT: [true, true, true, false]
```

**Explanation:** the limit is 3 and all four requests are in the same minute, so only the fourth is refused.

## See your logs

Put `console.log` anywhere in `task11.ts`, then run `npm run try:backend:11` (or open `task11.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:backend:11 2`.
