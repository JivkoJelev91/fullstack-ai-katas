# Cut a Long Tool Result

**Task ID:** AGENT-006 · **File:** `src/agents/task6/task6.ts` · **Tests:** `npm run test:agents:6` · **Try:** F5 or `npm run try:agents:6`

## REQUIREMENT

A huge tool result costs tokens and can break the request, so cut it and tell the model. Write `toolMessage(callId, result, maxChars)`: return `{ role: "tool", toolCallId: callId, content }`. The text is `result` if it is a string, else `JSON.stringify(result)`. At most `maxChars` characters → the whole text. Longer → the first `maxChars` characters, a new line, then `[cut: N more characters]` (N = how many were left out).

## Example 1

```text
INPUT:  callId = "call_7", result = "Order A1: shipped. Order B2: waiting. Order C3: lost."  (53 characters), maxChars = 18
OUTPUT: { role: "tool", toolCallId: "call_7", content: "Order A1: shipped.\n[cut: 35 more characters]" }
```

**Explanation:** 53 − 18 = 35 left out.

## Example 2

```text
INPUT:  callId = "call_1", result = { temperature: 21 }, maxChars = 100
OUTPUT: content = '{"temperature":21}'
```

**Explanation:** not a string, so JSON; short enough.

## Example 3

```text
INPUT:  callId = "call_1", result = "Hello", maxChars = 5
OUTPUT: content = "Hello"
```

**Explanation:** exactly 5 is not cut.

## Example 4

```text
INPUT:  callId = "call_1", result = [1, 2, 3, 4, 5], maxChars = 5
OUTPUT: content = "[1,2,\n[cut: 6 more characters]"
```

**Explanation:** `[1,2,3,4,5]` has 11 characters.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:agents:6` (or open `task6.ts` and press **F5**). It calls `toolMessage` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:agents:6 2`.
