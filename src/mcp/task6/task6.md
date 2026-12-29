# Tools from Two Servers

**Task ID:** MCP-006 · **File:** `src/mcp/task6/task6.ts` · **Tests:** `npm run test:mcp:6` · **Try:** F5 or `npm run try:mcp:6`

## REQUIREMENT

An agent connected to several MCP servers shows the model all tools in one list, each with its server's name in front (`mail__search`, `files__search`). `servers` is an object: server name → MCP `Client`. The example servers are in `servers.ts`.

- `listAllTools(servers)`: for every server in order (`Object.entries`), every tool from `client.listTools()` as `{ name: "<server>__<tool>", description, parameters: <the tool's inputSchema> }`.
- `callTool(servers, name, args)`: the part before the **first** `__` is the server, the rest is the tool. Call `client.callTool({ name: <tool>, arguments: args })` on that server and return `{ text, isError }`:
  - `text`: the `text` of every item in the result's `content`, joined with `"\n"`.
  - `isError`: `true` if the result has `isError: true`, else `false`.
- A server that is not in `servers` → throw `Error("Unknown server: <server>")`.

In the examples, `servers = { mail, files }` means `{ mail: <client of mailServer()>, files: <client of filesServer()> }`:

```text
mail:  search({ word })      → "2 mails with <word>"
files: search({ word })      → two texts: "report.txt" and "<word>.md"
files: read_file({ path })   → "Contents of a.txt" for "a.txt", else "No file <path>" with isError: true
db:    get__row({})          → "row 1"
```

## Example 1

```text
INPUT:  listAllTools(servers)
        servers = { mail, files }
OUTPUT: [ { name: "mail__search", description: "Search the mail",
            parameters: { type: "object", properties: { word: { type: "string" } }, required: ["word"],
                          $schema: "https://json-schema.org/draft/2020-12/schema" } },
          { name: "files__search", description: "Search the files",
            parameters: { type: "object", properties: { word: { type: "string" } }, required: ["word"],
                          $schema: "https://json-schema.org/draft/2020-12/schema" } },
          { name: "files__read_file", description: "Read a file",
            parameters: { type: "object", properties: { path: { type: "string" } }, required: ["path"],
                          $schema: "https://json-schema.org/draft/2020-12/schema" } } ]
```

**Explanation:** `parameters` is the tool's `inputSchema` as the server sends it.

## Example 2

```text
INPUT:  callTool(servers, name, args)
        servers = { mail, files }
        name    = "files__read_file"
        args    = { path: "a.txt" }
OUTPUT: { text: "Contents of a.txt", isError: false }
```

**Explanation:** the `files` server got the call `read_file` with `{ path: "a.txt" }`.

## Example 3

```text
INPUT:  callTool(servers, name, args)
        servers = { mail, files }
        name    = "mail__search"
        args    = { word: "invoice" }
OUTPUT: { text: "2 mails with invoice", isError: false }
```

**Explanation:** `mail` is the server and `search` is its tool, so the answer comes from the mail server.

## Example 4

```text
INPUT:  callTool(servers, name, args)
        servers = { mail, files }
        name    = "files__search"
        args    = { word: "invoice" }
OUTPUT: { text: "report.txt\ninvoice.md", isError: false }
```

**Explanation:** both servers have `search`; this one goes to `files`. Its result has two texts, joined with a new line.

## Example 5

```text
INPUT:  callTool(servers, name, args)
        servers = { mail, files }
        name    = "files__read_file"
        args    = { path: "b.txt" }
OUTPUT: { text: "No file b.txt", isError: true }
```

**Explanation:** the tool answered with `isError: true`. It is passed on, not thrown.

## Example 6

```text
INPUT:  callTool(servers, name, args)
        servers = { mail, files }
        name    = "news__search"
        args    = {}
OUTPUT: throws Error("Unknown server: news")
```

**Explanation:** `servers` has only `mail` and `files`, so there is no server `news` to ask.

## Example 7

```text
INPUT:  callTool(servers, name, args)
        servers = { db }
        name    = "db__get__row"
        args    = {}
OUTPUT: { text: "row 1", isError: false }
```

**Explanation:** split at the first `__` only: server `db`, tool `get__row`.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:mcp:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:mcp:6 2`.
