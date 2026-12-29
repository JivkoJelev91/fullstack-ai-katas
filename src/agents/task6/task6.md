# Cut a Long Tool Result

**Task ID:** AGENT-006 · **File:** `src/agents/task6/task6.ts` · **Tests:** `npm run test:agents:6` · **Try:** F5 or `npm run try:agents:6`

## REQUIREMENT

A huge tool result costs tokens and can break the request, so cut it and tell the model. Write `toolMessage(callId, result, maxChars)`: return `{ role: "tool", toolCallId: callId, content }`. The text is `result` if it is a string, else `JSON.stringify(result)`. At most `maxChars` characters → the whole text. Longer → the first `maxChars` characters, a new line (`\n`), then `[cut: N more characters]`, where N is how many characters were left out.

## Example 1

```text
INPUT:  callId = "call_7", result = "Order A1: shipped. Order B2: waiting. Order C3: lost.", maxChars = 18
OUTPUT: { role: "tool", toolCallId: "call_7", content: "Order A1: shipped.\n[cut: 35 more characters]" }
```

**Explanation:** `result` has 53 characters. 53 − 18 = 35 left out.

## Example 2

```text
INPUT:  callId = "call_2", result = { temperature: 21 }, maxChars = 100
OUTPUT: { role: "tool", toolCallId: "call_2", content: '{"temperature":21}' }
```

**Explanation:** not a string, so `JSON.stringify`; 18 characters is short enough.

## Example 3

```text
INPUT:  callId = "call_3", result = "Hello", maxChars = 5
OUTPUT: { role: "tool", toolCallId: "call_3", content: "Hello" }
```

**Explanation:** exactly 5 characters is not longer than 5, so nothing is cut. A string is used as it is, without quotes.

## Example 4

```text
INPUT:  callId = "call_4", result = "Hello!", maxChars = 5
OUTPUT: { role: "tool", toolCallId: "call_4", content: "Hello\n[cut: 1 more characters]" }
```

**Explanation:** 6 characters, one too many.

## Example 5

```text
INPUT:  callId = "call_5", result = [1, 2, 3, 4, 5], maxChars = 5
OUTPUT: { role: "tool", toolCallId: "call_5", content: "[1,2,\n[cut: 6 more characters]" }
```

**Explanation:** `[1,2,3,4,5]` has 11 characters: the first 5 stay, 6 are left out.

## Example 6

```text
INPUT:  callId = "call_6", result = 12345, maxChars = 3
OUTPUT: { role: "tool", toolCallId: "call_6", content: "123\n[cut: 2 more characters]" }
```

**Explanation:** a number is not a string, so it becomes the text `"12345"` first.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:agents:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:agents:6 2`.
