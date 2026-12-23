# An Agent That Uses MCP

**Task ID:** MCP-003 · **File:** `src/mcp/task3/task3.ts` · **Tests:** `npm run test:mcp:3` · **Try:** F5 or `npm run try:mcp:3` · **Real model:** `npm run try:mcp:3 1 real`

## REQUIREMENT

Your agent connects to an MCP server and runs the server's tools for the model. Write `runAgent(question, model, client)`; `client` is already connected to the server.

1. Get the tools with `await client.listTools()`. The model gets them as `{ name, description, parameters: inputSchema }`, in every call.
2. Start with the messages `[{ role: "user", content: question }]`.
3. Call the model with `await model.chat({ messages, tools })` and add its `message` to `messages`.
4. No `toolCalls` in it → return its `content`.
5. Otherwise, for every tool call: `await client.callTool({ name, arguments: JSON.parse(call.arguments) })` runs it on the server; add `{ role: "tool", toolCallId: call.id, content }`, where `content` is the `text` of the first item of the result's `content`. Then go back to step 3.

The server of the examples has one tool, `add` ("Add two numbers", input `{ a: number, b: number }`), that gives the text of `a + b`. The `model` answers its answers in order, but an answer comes only when the model gets the right messages and the server's tools; otherwise it answers `"the model got: ..."`.

## Example 1

```text
INPUT:  question = "2 + 3?"
        model    = answers [call add({ a: 2, b: 3 }), "It is 5."]
        client   = connected to the server with add
OUTPUT: "It is 5."
```

**Explanation:** call 1 of the model gets 1 message and wants `add`. The server gives `"5"`. Call 2 gets 3 messages: the question, the message with the tool call, and `{ role: "tool", toolCallId: "call_1", content: "5" }`.

## Example 2

```text
INPUT:  question = "Hi"
        model    = answers ["Hello!"]
        client   = connected to the server with add
OUTPUT: "Hello!"
```

**Explanation:** no tool calls, so the first answer is returned. The model still gets the tools.

## Example 3

```text
INPUT:  question = "1 + 1 and 2 + 2?"
        model    = answers [one message that calls add({ a: 1, b: 1 }) and add({ a: 2, b: 2 }), "2 and 4."]
        client   = connected to the server with add
OUTPUT: "2 and 4."
```

**Explanation:** both tool calls run, so call 2 gets 4 messages: the question, the message with 2 tool calls, `"2"` and `"4"`.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:mcp:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:mcp:3 2`.

**With a real model:** add `real` at the end: `npm run try:mcp:3 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
