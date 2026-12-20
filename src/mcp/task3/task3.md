# An Agent That Uses MCP

**Task ID:** MCP-003 · **File:** `src/mcp/task3/task3.ts` · **Tests:** `npm run test:mcp:3`

## REQUIREMENT

Your agent connects to an MCP server and runs its tools (the loop of BASIC-013). Write `runAgent(question, model, client)`: get the tools with `client.listTools()` and give them to the model in every call as `{ name, description, parameters: inputSchema }`. Start with the question as a `user` message; call the model and add its message; for every tool call run `client.callTool` and add `{ role: "tool", toolCallId, content }` (`content` = the `text` of the result's first item). No tool calls → return the model's `content`.

## Example 1

```text
INPUT:  question = "2 + 3?", the server has the tool add
        the model answers: call add({ "a": 2, "b": 3 }), then "It is 5."
OUTPUT: "It is 5."
```

**Explanation:** the tool runs on the server and returns "5", which goes back to the model.
