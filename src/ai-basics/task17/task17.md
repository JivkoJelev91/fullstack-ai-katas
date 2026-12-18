# A Model as a Judge

**Task ID:** BASIC-017 · **Level:** 1 · **File:** `src/ai-basics/task17/task17.ts` · **Tests:** `npm run test:basics:17`

"Is this answer polite?" can't be checked with `===`. So you ask a second model to judge the answer. It must answer in a fixed form that your code can read.

## judge(answer, rule, llm)

**REQUIREMENT:** Call the model once with one `user` message that contains the `answer` and the `rule` (the rest of the text is yours). Read what it wrote:

| The model writes | OUTPUT |
| --- | --- |
| `PASS` | `{ passed: true, reason: "" }` |
| `FAIL: It is rude.` | `{ passed: false, reason: "It is rude." }` |
| anything else | throw an `Error` (any message) |

Spaces and new lines around the model's text don't matter. Otherwise the text must be exactly `PASS`, or start with `FAIL: `:

| The model writes | OUTPUT |
| --- | --- |
| `  PASS  ` | `{ passed: true, reason: "" }` |
| `FAIL: Too long: 5 lines` | `{ passed: false, reason: "Too long: 5 lines" }` (the reason is everything after the first `FAIL: `) |
| `I think PASS`, `PASS because it is nice`, an empty text | throw an `Error` |

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:17`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:17`, your logs are under every test, in the lines that start with `LOG:`.
