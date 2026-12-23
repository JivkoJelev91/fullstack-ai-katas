# A Server with One Tool

**Task ID:** MCP-001 · **File:** `src/mcp/task1/task1.ts` · **Tests:** `npm run test:mcp:1`

## REQUIREMENT

MCP is a standard way to give tools to any AI app (Claude, VS Code, Cursor …). Write `createServer(notes)`: return an MCP server with one tool `search_notes` that takes `{ word: string }` and returns the notes containing the word (case ignored), one per line, or the text `No notes found`.

## Example 1

```text
INPUT:  notes = ["Buy milk", "Call Ana", "Milk is cheap"], tool call { "word": "milk" }
OUTPUT: "Buy milk\nMilk is cheap"
```

## Example 2

```text
INPUT:  notes = same as Example 1, tool call { "word": "pizza" }
OUTPUT: "No notes found"
```
