# A Server with One Tool

**Task ID:** MCP-001 · **Level:** 1 · **File:** `src/mcp/task1/task1.ts` · **Tests:** `npm run test:mcp:1`

**MCP** (Model Context Protocol) is a standard way to give tools to any AI app. You write the server once, and Claude, VS Code, Cursor and others can use its tools.

## createServer(notes)

**REQUIREMENT:** Return an MCP server with one tool named `search_notes`. It takes `{ word: string }` and returns the notes that contain the word, one note per line. Big and small letters don't matter. If there are none, it returns the text `No notes found`.

**INPUT:** notes `["Buy milk", "Call Ana", "Milk is cheap"]`, tool call `{ "word": "milk" }`

**OUTPUT:** the text of the result

```
Buy milk
Milk is cheap
```
