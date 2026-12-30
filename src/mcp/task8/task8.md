# Call the Right Server

**Task ID:** MCP-008 · **File:** `src/mcp/task8/task8.ts` · **Tests:** `npm run test:mcp:8` · **Try:** F5 or `npm run try:mcp:8`

## REQUIREMENT

In MCP-006 the model sees the tools of several MCP servers in one list, each with its server's name in front: `files__read_file`. When the model wants this tool, you find out which server has it and call it there by its own name, `read_file`.

Write `callTool(servers, name, args)`:

- Split `name` at the **first** `__`: before it is the server, after it is the tool.
- This server is not in `servers` → throw `Error("Unknown server: <server>")`.
- Otherwise call the tool on this server and return `toAnswer(result)`.

## What you get

- `servers`: an object, name of the server → its MCP client.
- `name`: the tool that the model asked for, like `"files__read_file"`.
- `args`: the input of the tool, like `{ path: "a.txt" }`. You only pass it on.

Ready in the starter: `toAnswer(result)` makes `{ text, isError }` from what the server gives. `text` is all its texts, joined with a new line.

In the examples `servers` is written as the list of the names: `["mail", "files"]` is `{ mail: <client of the mail server>, files: <client of the files server> }`. Their tools (in `servers.ts`):

```text
mail:  search({ word })      → "2 mails with <word>"
files: search({ word })      → two texts: "report.txt" and "<word>.md"
files: read_file({ path })   → "Contents of a.txt" for "a.txt", else "No file <path>" with isError: true
db:    get__row({})          → "row 1"
```

## Example 1

```text
INPUT:  servers = ["mail", "files"], name = "files__read_file", args = { path: "a.txt" }
OUTPUT: { text: "Contents of a.txt", isError: false }
```

**Explanation:** the `files` server got the call `read_file` with `{ path: "a.txt" }`.

## Example 2

```text
INPUT:  servers = ["mail", "files"], name = "mail__search", args = { word: "invoice" }
OUTPUT: { text: "2 mails with invoice", isError: false }
```

**Explanation:** `mail` is the server and `search` is its tool, so the answer comes from the mail server.

## Example 3

```text
INPUT:  servers = ["mail", "files"], name = "files__search", args = { word: "invoice" }
OUTPUT: { text: "report.txt\ninvoice.md", isError: false }
```

**Explanation:** both servers have `search`; this one goes to `files`. Its result has two texts, joined with a new line.

## Example 4

```text
INPUT:  servers = ["mail", "files"], name = "files__read_file", args = { path: "b.txt" }
OUTPUT: { text: "No file b.txt", isError: true }
```

**Explanation:** the tool answered with `isError: true`. It is passed on, not thrown.

## Example 5

```text
INPUT:  servers = ["mail", "files"], name = "news__search", args = {}
OUTPUT: throws Error("Unknown server: news")
```

**Explanation:** `servers` has only `mail` and `files`, so there is no server `news` to ask.

## Example 6

```text
INPUT:  servers = ["db"], name = "db__get__row", args = {}
OUTPUT: { text: "row 1", isError: false }
```

**Explanation:** split at the first `__` only: server `db`, tool `get__row`.

## See your logs

Put `console.log` anywhere in `task8.ts`, then run `npm run try:mcp:8` (or open `task8.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:mcp:8 2`.
