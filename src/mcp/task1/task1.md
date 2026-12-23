# A Server with One Tool

**Task ID:** MCP-001 · **File:** `src/mcp/task1/task1.ts` · **Tests:** `npm run test:mcp:1` · **Try:** F5 or `npm run try:mcp:1`

## REQUIREMENT

MCP is a standard way to give tools to any AI app (Claude, VS Code, Cursor …): you write a server once, and every app can use its tools. Write `createServer(notes)`: return an MCP server with one tool, `search_notes`.

- Its input is `{ word: string }` (a zod schema: `z.object({ word: z.string() })`).
- It returns the notes that contain `word`, with capital letters not mattering, one note per line (joined with `\n`), in the order of `notes`. No note contains it → the text `No notes found`.
- An MCP tool returns `{ content: [{ type: "text", text: <the text> }] }`. The starter shows how to register a tool.

Each example is a new server with these notes, and one call of the tool by an MCP client, like an AI app makes it. OUTPUT is the result the client gets.

## Example 1

```text
INPUT:  notes = ["Buy milk", "Call Ana", "Milk is cheap"]
        callTool({ name: "search_notes", arguments: { word: "milk" } })
OUTPUT: { content: [ { type: "text", text: "Buy milk\nMilk is cheap" } ] }
```

**Explanation:** "Buy milk" and "Milk is cheap" contain "milk" (the capital M doesn't matter), "Call Ana" doesn't.

## Example 2

```text
INPUT:  notes = ["Buy milk", "Call Ana", "Milk is cheap"]
        callTool({ name: "search_notes", arguments: { word: "pizza" } })
OUTPUT: { content: [ { type: "text", text: "No notes found" } ] }
```

**Explanation:** no note contains "pizza".

## Example 3

```text
INPUT:  notes = ["Buy milk", "Call Ana", "Milk is cheap"]
        callTool({ name: "search_notes", arguments: { word: "ANA" } })
OUTPUT: { content: [ { type: "text", text: "Call Ana" } ] }
```

**Explanation:** "ANA" and "Ana" are the same word when capital letters don't matter.

## Example 4

```text
INPUT:  notes = ["Buy milk", "Call Ana", "Milk is cheap"]
        callTool({ name: "search_notes", arguments: { word: "mil" } })
OUTPUT: { content: [ { type: "text", text: "Buy milk\nMilk is cheap" } ] }
```

**Explanation:** "contains" means a part of the text is enough.

## See your logs

Put `console.log` anywhere in `task1.ts`, then run `npm run try:mcp:1` (or open `task1.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:mcp:1 2`.
