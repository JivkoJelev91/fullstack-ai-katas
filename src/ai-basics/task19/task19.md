# Wait and Try Again

**Task ID:** BASIC-019 · **Level:** 1 · **File:** `src/ai-basics/task19/task19.ts` · **Tests:** `npm run test:basics:19`

Sometimes the model is busy and the call fails. You wait a little and try again, and every time you wait longer.

## retry(call, tries, wait)

**REQUIREMENT:**

1. Run `await call()`. If it works, return the result.
2. If it throws, `await wait(1)` and try again. After the second failure `await wait(2)`, after the third `await wait(3)`, and so on.
3. Try at most `tries` times. When the last try fails, throw its error and don't wait.

**INPUT:** `tries` is 3

| What `call` does | OUTPUT | Waits |
| --- | --- | --- |
| returns `"ok"` | `"ok"` | none |
| throws, throws, returns `"ok"` | `"ok"` | `wait(1)`, `wait(2)` |
| always throws `Error("busy")` | throws `Error("busy")` | `wait(1)`, `wait(2)` |
