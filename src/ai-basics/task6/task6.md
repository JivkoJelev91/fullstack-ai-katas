# Collect a Stream

**Task ID:** BASIC-006 · **Level:** 1 · **File:** `src/ai-basics/task6/task6.ts` · **Tests:** `npm run test:basics:6`

A model can send its answer in small pieces while it writes. The screen shows the text that has arrived so far, and at the end you need the whole answer.

## collectStream(pieces, onText)

**REQUIREMENT:** Read the pieces one by one. After every piece, call `onText` with **all the text so far**. At the end, return the whole text.

**INPUT:** the pieces `"Hel"`, `"lo"`, `"!"`

**OUTPUT:**

| Piece | Call |
| --- | --- |
| `"Hel"` | `onText("Hel")` |
| `"lo"` | `onText("Hello")` |
| `"!"` | `onText("Hello!")` |
| end | return `"Hello!"` |

Call `onText` right after each piece arrives, before you read the next one. An empty piece `""` is a piece too: call `onText` again with the same text.

No pieces → return `""` and don't call `onText`.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:6`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:6`, your logs are under every test, in the lines that start with `LOG:`.
