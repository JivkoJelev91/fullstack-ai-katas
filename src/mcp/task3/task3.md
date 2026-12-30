# An Agent That Uses MCP

**Task ID:** MCP-003 · **File:** `src/mcp/task3/task3.ts` · **Tests:** `npm run test:mcp:3` · **Try:** F5 or `npm run try:mcp:3` · **Real model:** `npm run try:mcp:3 1 real`

## REQUIREMENT

Your agent has no tools of its own. It connects to an **MCP server**, asks which tools it has, and runs them there. The agent loop is ready in the starter (`runAgent`, like in BASIC-013). Write the two functions that talk to the server:

- `getTools(client)`: asks the server for its tools and returns them in the shape the model expects: `{ name, description, parameters }`. `parameters` is the tool's `inputSchema`.
- `runTool(client, call)`: runs one tool call of the model on the server and returns the text of the first item in the result's `content`.

## What you get

- `client`: already connected to the server.
- `call`: what the model asked for, like `{ id: "call_1", name: "add", arguments: '{"a":2,"b":3}' }`. `arguments` is JSON **text**, but the server wants an object.

The examples run the whole agent, `runAgent(question, model, client)`.

The server of the examples has one tool, `add` ("Add two numbers", input `{ a: number, b: number }`), that gives the text of `a + b`. The `model` answers its answers in order, but an answer comes only when the model gets the right messages and the server's tools; otherwise it answers `"the model got: ..."`.

## Example 1

```text
THE MODEL answers, call by call:
  1. call add({ a: 2, b: 3 })
  2. "It is 5."

INPUT:  question = "2 + 3?"
OUTPUT: "It is 5."
```

**Explanation:** call 1 of the model gets 1 message and wants `add`. The server gives `"5"`. Call 2 gets 3 messages: the question, the message with the tool call, and `{ role: "tool", toolCallId: "call_1", content: "5" }`.

## Example 2

```text
THE MODEL answers, call by call:
  1. "Hello!"

INPUT:  question = "Hi"
OUTPUT: "Hello!"
```

**Explanation:** no tool calls, so the first answer is returned. The model still gets the tools.

## Example 3

```text
THE MODEL answers, call by call:
  1. call add({ a: 1, b: 1 }) and add({ a: 2, b: 2 }), in one message
  2. "2 and 4."

INPUT:  question = "1 + 1 and 2 + 2?"
OUTPUT: "2 and 4."
```

**Explanation:** both tool calls run, so call 2 gets 4 messages: the question, the message with 2 tool calls, `"2"` and `"4"`.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:mcp:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:mcp:3 2`.

**With a real model:** add `real` at the end: `npm run try:mcp:3 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
