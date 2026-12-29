# Run a Tool

**Task ID:** BASIC-012 · **File:** `src/ai-basics/task12/task12.ts` · **Tests:** `npm run test:basics:12` · **Try:** F5 or `npm run try:basics:12`

## REQUIREMENT

A model can't run code; it asks you to run a function (a tool). Write `runTool(call, tools)`: find the function named `call.name`, run it with `JSON.parse(call.arguments)` (`arguments` is always valid JSON text) and `await` its result, and return `{ role: "tool", toolCallId: call.id, content }`. `content` is the result as `JSON.stringify` text; for a missing function `Unknown tool: <name>`; if the function throws, `Error: <its message>`. Never throw: the model must see the error.

## Example 1

```text
TOOLS: getWeather({ city: "Sofia" }) gives { temperature: 21 }, for any other city it throws Error("No data for <city>")

INPUT:  call = { id: "call_1", name: "getWeather", arguments: '{"city":"Sofia"}' }
OUTPUT: { role: "tool", toolCallId: "call_1", content: '{"temperature":21}' }
```

**Explanation:** the function exists, so its result becomes JSON text.

## Example 2

```text
TOOLS: getWeather({ city: "Sofia" }) gives { temperature: 21 }, for any other city it throws Error("No data for <city>")

INPUT:  call = { id: "call_2", name: "getStock", arguments: "{}" }
OUTPUT: { role: "tool", toolCallId: "call_2", content: "Unknown tool: getStock" }
```

**Explanation:** there is no `getStock`.

## Example 3

```text
TOOLS: getWeather({ city: "Sofia" }) gives { temperature: 21 }, for any other city it throws Error("No data for <city>")

INPUT:  call = { id: "call_3", name: "getWeather", arguments: '{"city":"Mars"}' }
OUTPUT: { role: "tool", toolCallId: "call_3", content: "Error: No data for Mars" }
```

**Explanation:** the error goes into `content` instead of being thrown.

## Example 4

```text
TOOLS: getStatus({}) gives "ok"

INPUT:  call = { id: "call_4", name: "getStatus", arguments: "{}" }
OUTPUT: { role: "tool", toolCallId: "call_4", content: '"ok"' }
```

**Explanation:** `JSON.stringify("ok")` keeps the quotes of a text, so `content` is the 4 characters `"ok"`.

## Example 5

```text
TOOLS: getTags({ post: 7 }) gives ["ai", "ts"]

INPUT:  call = { id: "call_5", name: "getTags", arguments: '{"post":7}' }
OUTPUT: { role: "tool", toolCallId: "call_5", content: '["ai","ts"]' }
```

**Explanation:** a list becomes JSON text too.

## See your logs

Put `console.log` anywhere in `task12.ts`, then run `npm run try:basics:12` (or open `task12.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:basics:12 2`.
