# Notes as Resources

**Task ID:** MCP-004 · **File:** `src/mcp/task4/task4.ts` · **Tests:** `npm run test:mcp:4` · **Try:** F5 or `npm run try:mcp:4`

## REQUIREMENT

A resource is something the app can read, with an address (URI) like `note://2`. Write `createServer(notes)`: register one template `server.registerResource("note", new ResourceTemplate("note://{id}", { list }), config, read)`. `list` returns `{ resources: [ { uri: "note://<id>", name: <title> } ] }` for every note in order. `read(uri, variables)` returns `{ contents: [ { uri: uri.href, text } ] }` for `variables.id`; no such note → throw `Error("Note not found: <id>")`.

## Example 1

```text
INPUT:  notes = [ { id: "1", title: "Shopping", text: "Milk, bread" }, { id: "2", title: "Ideas", text: "Learn MCP" } ]
        listResources()
OUTPUT: resources: [ { uri: "note://1", name: "Shopping" }, { uri: "note://2", name: "Ideas" } ]
```

## Example 2

```text
INPUT:  notes = same as Example 1
        readResource({ uri: "note://2" })
OUTPUT: contents: [ { uri: "note://2", text: "Learn MCP" } ]
```

## Example 3

```text
INPUT:  notes = same as Example 1
        readResource({ uri: "note://9" })
OUTPUT: throws Error("Note not found: 9")
```

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:mcp:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:mcp:4 2`.
