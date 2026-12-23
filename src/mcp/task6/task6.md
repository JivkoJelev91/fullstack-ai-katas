# Tools from Two Servers

**Task ID:** MCP-006 · **File:** `src/mcp/task6/task6.ts` · **Tests:** `npm run test:mcp:6` · **Try:** F5 or `npm run try:mcp:6`

## REQUIREMENT

An agent connected to several MCP servers shows the model all tools in one list, each with its server's name in front (`mail__search`, `files__search`). `servers` is an object server name → `Client`.

- `listAllTools(servers)`: for every server in order (`Object.entries`), every tool from `client.listTools()` as `{ name: "<server>__<tool>", description, parameters: inputSchema }`.
- `callTool(servers, name, args)`: the part before the first `__` is the server, the rest is the tool. Call `client.callTool({ name, arguments: args })` and return `{ text: <every content text joined with a new line>, isError: <true if the result has isError: true, else false> }`. Unknown server → throw `Error("Unknown server: <server>")`.

## Example 1

```text
INPUT:  listAllTools(servers)
        servers = { mail: search ("Search the mail"),
                    files: search ("Search the files"), read_file ("Read a file") }   (in servers.ts)
OUTPUT: [ { name: "mail__search", description: "Search the mail", … },
          { name: "files__search", description: "Search the files", … },
          { name: "files__read_file", description: "Read a file", … } ]
```

## Example 2

```text
INPUT:  callTool(servers, name, args)
        servers = same as Example 1
        name    = "files__read_file"
        args    = { path: "a.txt" }
OUTPUT: { text: "Contents of a.txt", isError: false }
```

**Explanation:** the `files` server got the call `read_file` with `{ path: "a.txt" }`.

## Example 3

```text
INPUT:  callTool(servers, name, args)
        servers = same as Example 1
        name    = "news__search"
        args    = {}
OUTPUT: throws Error("Unknown server: news")
```

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:mcp:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:mcp:6 2`.
