# Cut a Long Tool Result

**Task ID:** AGENT-006 · **Level:** 1 · **File:** `src/agents/task6/task6.ts` · **Tests:** `npm run test:agents:6`

A tool can return much more than the model needs: a search with 500 results, a whole web page, a log file. Everything you send goes into the context window and costs tokens, and a very long result can push the earlier messages out or fail the request. So you cut the result before you send it, and **you tell the model it was cut**, so it doesn't think it saw everything.

## toolMessage(callId, result, maxChars)

**REQUIREMENT:** Return the tool message `{ role: "tool", toolCallId: callId, content }`.

1. The text of the result: a string is used as it is. Anything else is turned into text with `JSON.stringify(result)`.
2. If the text has at most `maxChars` characters, `content` is the whole text.
3. If it is longer, `content` is the first `maxChars` characters, then a new line, then `[cut: N more characters]`, where N is how many characters were left out.

**INPUT:**

```
callId:   "call_7"
result:   "Order A1: shipped. Order B2: waiting. Order C3: lost."   (53 characters)
maxChars: 18
```

**OUTPUT:**

```
{ role: "tool", toolCallId: "call_7",
  content: "Order A1: shipped.\n[cut: 35 more characters]" }
```

53 − 18 = 35 characters were left out.

| result | maxChars | content |
| --- | --- | --- |
| `{ temperature: 21 }` | 100 | `{"temperature":21}` (JSON, short enough) |
| `"Hello"` | 5 | `Hello` (exactly 5 is not cut) |
| `[1, 2, 3, 4, 5]` | 5 | `[1,2,` + new line + `[cut: 6 more characters]` (`[1,2,3,4,5]` has 11) |

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:agents:6`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:agents:6`, your logs are under every test, in the lines that start with `LOG:`.
