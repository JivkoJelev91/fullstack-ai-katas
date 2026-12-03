# A Cache with a Limit

**Task ID:** INT-005 · **Level:** 1 · **File:** `src/interview/task5/task5.ts` · **Tests:** `npm run test:interview:5`

A cache keeps ready answers, so you don't pay the model twice. It has a limit, so something old must go.

## AnswerCache

**REQUIREMENT:** `new AnswerCache(limit)` keeps at most `limit` answers. When it is full, `set` removes the one that was **not used for the longest time**. Both `get` and `set` count as using it. `get` returns `undefined` when there is no answer.

**INPUT and OUTPUT:**

```
const cache = new AnswerCache(2);
cache.set("a", "1");
cache.set("b", "2");
cache.get("a");        → "1"         now "b" is the oldest
cache.set("c", "3");                 full, so "b" goes out
cache.get("b");        → undefined
cache.get("a");        → "1"
```
