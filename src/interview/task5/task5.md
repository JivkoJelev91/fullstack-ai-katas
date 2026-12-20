# A Cache with a Limit

**Task ID:** INT-005 · **File:** `src/interview/task5/task5.ts` · **Tests:** `npm run test:interview:5`

## REQUIREMENT

Write the class `AnswerCache`: `new AnswerCache(limit)` keeps at most `limit` answers. When it is full, `set` removes the one not used for the longest time; both `get` and `set` count as using it. `get` returns `undefined` when there is no answer.

## Example 1

```text
INPUT:  cache = new AnswerCache(2)
        cache.set("a", "1"); cache.set("b", "2"); cache.get("a")
        cache.set("c", "3"); cache.get("b"); cache.get("a")
OUTPUT: get("a") → "1", get("b") → undefined, get("a") → "1"
```

**Explanation:** after `get("a")`, "b" is the least recently used, so `set("c")` removes it.
