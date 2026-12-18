# Tools from Two Servers

**Task ID:** MCP-006 · **Level:** 2 · **File:** `src/mcp/task6/task6.ts` · **Tests:** `npm run test:mcp:6`

A real agent is connected to several MCP servers at once: one for the calendar, one for the mail, one for the files. The model must see **all** their tools in one list. Two servers can have a tool with the same name (`search` in the mail and `search` in the files), so every tool gets the name of its server in front: `mail__search`, `files__search`. When the model calls `files__search`, you send the call to the `files` server as `search`.

## Explanation

`servers` is an object: the name of a server → its connected `Client`.

| Call | What you get |
| --- | --- |
| `client.listTools()` | `{ tools }`; every tool has `name`, `description` and `inputSchema` |
| `client.callTool({ name, arguments })` | `{ content, isError }`; `content` is a list of `{ type: "text", text }` |

`Object.entries(servers)` gives the pairs `[name, client]` in order.

## listAllTools(servers)

**REQUIREMENT:** Return the tools of every server, server by server in the order of `servers`, and the tools of one server in their order. Every tool is a `ToolSpec`:

```
{ name: "<server>__<tool>", description: <its description>, parameters: <its inputSchema> }
```

## callTool(servers, name, args)

**REQUIREMENT:** `name` is a full name like `files__search`. The part before the **first** `__` is the server, the rest is the tool. Call that tool on that server with `args` and return `{ text, isError }`:

- `text`: the `text` of every content item, joined with a new line
- `isError`: `true` if the server's result has `isError: true`, otherwise `false`

A server name that is not in `servers` → throw an `Error` with the message `Unknown server: <server>`.

**INPUT:** the two servers in `servers.ts` in this folder. `mail` has `search` ("Search the mail"), `files` has `search` ("Search the files") and `read_file` ("Read a file").

**OUTPUT** of `listAllTools(servers)`, the names and descriptions:

| name | description |
| --- | --- |
| `mail__search` | Search the mail |
| `files__search` | Search the files |
| `files__read_file` | Read a file |

`callTool(servers, "files__read_file", { path: "a.txt" })` → `{ text: "Contents of a.txt", isError: false }`. The `files` server got the call `read_file` with `{ path: "a.txt" }`.

`callTool(servers, "news__search", {})` → throws `Unknown server: news`.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:mcp:6`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:mcp:6`, your logs are under every test, in the lines that start with `LOG:`.
