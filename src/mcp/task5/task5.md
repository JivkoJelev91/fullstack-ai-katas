# A Prompt from the Server

**Task ID:** MCP-005 · **File:** `src/mcp/task5/task5.ts` · **Tests:** `npm run test:mcp:5` · **Try:** F5 or `npm run try:mcp:5`

## REQUIREMENT

An MCP prompt is a ready, tested message the app can show as a command. Write `createServer()`: `server.registerPrompt("summarize", { description: "Summarize a text", argsSchema: { text, words } }, fill)` with two string arguments (prompt arguments are always strings). `fill` returns one user message `{ role: "user", content: { type: "text", text } }` with the text `Summarize this in at most <words> words:` + empty line + `<text>`. A missing argument fails (the SDK checks your schema).

## Example 1

```text
INPUT:  getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools.", words: "5" } })
OUTPUT: messages: [ { role: "user",
                      content: { type: "text", text: "Summarize this in at most 5 words:\n\nMCP lets any app use the same tools." } } ]
```

## Example 2

```text
INPUT:  getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools." } })
OUTPUT: throws
```

**Explanation:** `words` is missing.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:mcp:5` (or open `task5.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:mcp:5 2`.
