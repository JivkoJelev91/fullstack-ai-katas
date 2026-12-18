# Did the Search Find It

**Task ID:** BASIC-018 · **Level:** 1 · **File:** `src/ai-basics/task18/task18.ts` · **Tests:** `npm run test:basics:18`

In RAG, a bad answer often comes from a bad search: the right document was never found. Recall measures this: how many of the right documents are among the first results?

## recallAt(found, relevant, count)

**REQUIREMENT:** Look only at the first `count` ids in `found`. Return what part of the `relevant` ids is there: how many `relevant` ids are among them / the number of `relevant` ids. It is a number from `0` to `1`. `relevant` is never empty. If `found` has fewer than `count` ids, look at all of them.

| found | relevant | count | OUTPUT | Why |
| --- | --- | --- | --- | --- |
| `["a", "b", "c", "d"]` | `["a", "d"]` | 4 | `1` | both are found |
| `["a", "b", "c", "d"]` | `["a", "d"]` | 2 | `0.5` | only a is in the first 2 |
| `["a", "b"]` | `["x"]` | 2 | `0` | x is not found |
| `["a"]` | `["a", "b"]` | 5 | `0.5` | only 1 id in `found`: a is there, b is not |

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:18`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:18`, your logs are under every test, in the lines that start with `LOG:`.
