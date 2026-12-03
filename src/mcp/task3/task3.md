# An Agent That Uses MCP

**Task ID:** MCP-003 · **Level:** 1 · **File:** `src/mcp/task3/task3.ts` · **Tests:** `npm run test:mcp:3`

Now the other side: your agent connects to an MCP server, gives its tools to the model, and runs them there. The loop is the same as in BASIC-013.

## runAgent(question, model, client)

**REQUIREMENT:**

1. Get the tools with `client.listTools()` and give them to the model in every call as `{ name, description, parameters }`. `parameters` is the tool's `inputSchema`.
2. Run the agent loop: start with the question as a `user` message, call the model, and add its message.
3. For every tool call, run the tool with `client.callTool` and add `{ role: "tool", toolCallId, content }`, where `content` is the `text` of the result's first item.
4. When the model has no tool calls, return its `content`.

**Example:** the server has the tool `add`, question `"2 + 3?"`

| Step | The model answers | You do |
| --- | --- | --- |
| 1 | call `add` with `{ "a": 2, "b": 3 }` | run it on the server, add the result `"5"` |
| 2 | `"It is 5."` | return `"It is 5."` |
