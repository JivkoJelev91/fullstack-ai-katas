# Don't Wait Forever

**Task ID:** AI-002 · **Level:** 1 · **File:** `src/ai/task2/task2.ts` · **Tests:** `npm run test:ai:2`

Sometimes the model doesn't answer at all. After some time you stop waiting.

## Explanation

You can't stop a promise, but you can stop **waiting** for it.

`Promise.race([...])` gets several promises and finishes with the first one that is ready. `setTimeout` can make one that fails after some time.

## withTimeout(answer, ms)

**REQUIREMENT:** `answer` is a promise. If it finishes in `ms` milliseconds, return its value. If it fails in this time, throw its error. Otherwise throw `Error("Too slow")`.

| INPUT | OUTPUT |
| --- | --- |
| an answer `"Hi"` after 1 ms, `ms` is 50 | `"Hi"` |
| an answer that never comes, `ms` is 50 | throws `Error("Too slow")` |
| an answer that fails with `Error("Down")` after 1 ms, `ms` is 50 | throws `Error("Down")` |
