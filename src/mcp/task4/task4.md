# Notes as Resources

**Task ID:** MCP-004 · **File:** `src/mcp/task4/task4.ts` · **Tests:** `npm run test:mcp:4` · **Try:** F5 or `npm run try:mcp:4`

## REQUIREMENT

A tool is something the model *does*; a resource is something the app can *read*, with an address (URI) like `note://2`. Write `createServer(notes)`: an MCP server with one resource template, registered as in the starter:

- name `"note"`, template `new ResourceTemplate("note://{id}", { list })`, config `{ description: "A note" }`.
- `list()` returns `{ resources: [...] }` with `{ uri: "note://<id>", name: <title> }` for every note, in order. The SDK adds the `description` of the config to each one.
- `read(uri, variables)` is called for one address: `variables.id` is the part in `{id}`. Return `{ contents: [{ uri: uri.href, text: <the note's text> }] }`. No note has this id → throw `Error("Note not found: <id>")`; the client gets this error.

Each example is a new server with these `notes` and one `request` of an MCP client: `"resources/list"` (all resources) or `"resources/read"` (the one at `uri`). OUTPUT is what the client gets.

## Example 1

```text
INPUT:  notes   = [ { id: "1", title: "Shopping", text: "Milk, bread" },
                    { id: "2", title: "Ideas", text: "Learn MCP" } ]
        request = "resources/list"
OUTPUT: { resources: [ { name: "Shopping", uri: "note://1", description: "A note" },
                       { name: "Ideas", uri: "note://2", description: "A note" } ] }
```

**Explanation:** one resource per note, with its address and its title as the name.

## Example 2

```text
INPUT:  notes   = [ { id: "1", title: "Shopping", text: "Milk, bread" },
                    { id: "2", title: "Ideas", text: "Learn MCP" } ]
        request = "resources/read"
        uri     = "note://2"
OUTPUT: { contents: [ { uri: "note://2", text: "Learn MCP" } ] }
```

**Explanation:** `{id}` in `note://{id}` is `"2"`, so the note with id 2.

## Example 3

```text
INPUT:  notes   = [ { id: "1", title: "Shopping", text: "Milk, bread" },
                    { id: "2", title: "Ideas", text: "Learn MCP" } ]
        request = "resources/read"
        uri     = "note://9"
OUTPUT: throws Error("Note not found: 9")
```

**Explanation:** no note has the id 9.

## Example 4

```text
INPUT:  notes = [ { id: "abc", title: "Trip", text: "Pack the tent" } ], request = "resources/read", uri = "note://abc"
OUTPUT: { contents: [ { uri: "note://abc", text: "Pack the tent" } ] }
```

**Explanation:** an id can be any text, not only a number.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:mcp:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:mcp:4 2`.
