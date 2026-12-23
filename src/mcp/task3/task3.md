# An Agent That Uses MCP

**Task ID:** MCP-003 · **File:** `src/mcp/task3/task3.ts` · **Tests:** `npm run test:mcp:3` · **Try:** F5 or `npm run try:mcp:3` · **Real model:** `npm run try:mcp:3 real`

## REQUIREMENT

Your agent connects to an MCP server and runs its tools (the loop of BASIC-013). Write `runAgent(question, model, client)`: get the tools with `client.listTools()` and give them to the model in every call as `{ name, description, parameters: inputSchema }`. Start with the question as a `user` message; call the model and add its message; for every tool call run `client.callTool` and add `{ role: "tool", toolCallId, content }` (`content` = the `text` of the result's first item). No tool calls → return the model's `content`.

## Example 1

```text
INPUT:  question = "2 + 3?"
        model    = answers [call add({ "a": 2, "b": 3 }), "It is 5."]
        client   = connected to a server with the tool add
OUTPUT: "It is 5."
```

**Explanation:** the tool runs on the server and returns "5", which goes back to the model.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:mcp:3` (or open `task3.ts` and press **F5**). It calls `runAgent` once, with Example 1, and shows only your `console.log`.

**With a real model:** add `real` at the end: `npm run try:mcp:3 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
