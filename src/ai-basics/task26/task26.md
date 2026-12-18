# At Most N at Once

**Task ID:** BASIC-026 · **Level:** 2 · **File:** `src/ai-basics/task26/task26.ts` · **Tests:** `npm run test:basics:26`

You must ask the model 100 questions, for example to tag 100 documents. One by one is slow. All 100 at once is too much: the provider answers `429 Too Many Requests` and your account has a limit. The usual way is in between: **at most N requests at the same time**. When one finishes, the next one starts.

## Explanation

A *job* here is a function that starts the work when you call it and returns a Promise: `jobs[0]()` starts the first job. Nothing starts until you call it, so you decide when each one starts.

One simple way: start `limit` *workers*. Each worker takes the next job that nobody has taken yet, waits for it, saves the result at the job's place, and takes the next one, until no jobs are left. When all workers are done, all results are there.

## runLimited(jobs, limit)

**REQUIREMENT:** Run all jobs and return their results **in the order of `jobs`** (not in the order they finished).

- Never more than `limit` jobs run at the same time.
- When a job finishes, start the next one at once (don't wait for a whole group to finish).
- No jobs → `[]`.
- If a job throws, `runLimited` rejects with that error.

**INPUT:** 4 jobs, `limit: 2`

| Job | Takes | Result |
| --- | --- | --- |
| 0 | 30 ms | `"a"` |
| 1 | 10 ms | `"b"` |
| 2 | 10 ms | `"c"` |
| 3 | 10 ms | `"d"` |

| Time | What happens |
| --- | --- |
| 0 ms | jobs 0 and 1 start (2 at once) |
| 10 ms | job 1 is done → job 2 starts |
| 20 ms | job 2 is done → job 3 starts |
| 30 ms | jobs 0 and 3 are done |

**OUTPUT:** `["a", "b", "c", "d"]`. Never more than 2 jobs ran at once, and everything took about 30 ms. Groups of two (0+1, then 2+3) would take 40 ms.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:26`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:26`, your logs are under every test, in the lines that start with `LOG:`.
