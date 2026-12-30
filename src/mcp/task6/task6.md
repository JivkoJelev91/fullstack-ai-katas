# Tools from Two Servers

**Task ID:** MCP-006 · **File:** `src/mcp/task6/task6.ts` · **Tests:** `npm run test:mcp:6` · **Try:** F5 or `npm run try:mcp:6`

## REQUIREMENT

An agent can be connected to several MCP servers, and the model sees all their tools in one list. Two servers can have a tool with the same name: `search` in the mail and `search` in the files. So the name of the server goes in front of the name of the tool: `mail__search`, `files__search`.

Write `listAllTools(servers)`. It returns all tools of all servers in one list: the servers in their order, and the tools of each server in the order the server gives them. Every tool is:

- `name`: `<server>__<tool>`, with two underscores (`SEPARATOR` in the starter);
- `description`: the same as in the server;
- `parameters`: the tool's `inputSchema`.

Calling a tool from this list is MCP-008.

## What you get

- `servers`: an object, name of the server → its MCP client. `await client.listTools()` asks the server which tools it has.

In the examples `servers` is written as the list of the names: `["mail", "files"]` is `{ mail: <client of the mail server>, files: <client of the files server> }`. The servers are in `servers.ts`. `mail` has the tool `search`; `files` has `search` and `read_file`.

## Example 1

```text
INPUT:  servers = ["mail", "files"]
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

**Explanation:** one tool of `mail`, then two of `files`. Both servers have `search`, but the names are different now. `parameters` is the `inputSchema` as the server sends it.

## Example 2

```text
INPUT:  servers = ["files", "mail"]
OUTPUT: [ { name: "files__search", description: "Search the files",
            parameters: { type: "object", properties: { word: { type: "string" } }, required: ["word"],
                          $schema: "https://json-schema.org/draft/2020-12/schema" } },
          { name: "files__read_file", description: "Read a file",
            parameters: { type: "object", properties: { path: { type: "string" } }, required: ["path"],
                          $schema: "https://json-schema.org/draft/2020-12/schema" } },
          { name: "mail__search", description: "Search the mail",
            parameters: { type: "object", properties: { word: { type: "string" } }, required: ["word"],
                          $schema: "https://json-schema.org/draft/2020-12/schema" } } ]
```

**Explanation:** the same servers in another order, so the tools of `files` come first.

## Example 3

```text
INPUT:  servers = ["mail"]
OUTPUT: [ { name: "mail__search", description: "Search the mail",
            parameters: { type: "object", properties: { word: { type: "string" } }, required: ["word"],
                          $schema: "https://json-schema.org/draft/2020-12/schema" } } ]
```

**Explanation:** only one server. The name of the server is still in front.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:mcp:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:mcp:6 2`.
