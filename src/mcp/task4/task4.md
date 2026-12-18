# Notes as Resources

**Task ID:** MCP-004 · **Level:** 1 · **File:** `src/mcp/task4/task4.ts` · **Tests:** `npm run test:mcp:4`

A **tool** is something the model *does*. A **resource** is something the app can *read*: a file, a note, a row of a table. Every resource has an address, its **URI**, like `note://2`. The client asks the server for the list of resources, the user (or the app) picks some, and the app puts their text in the context of the model.

## Explanation

You have many notes, so you don't register every note on its own. You register **one template** for all of them: `new ResourceTemplate("note://{id}", { list })`. `{id}` is a place in the address, like a route parameter in Express (`/notes/:id`).

`server.registerResource(name, template, config, read)` has two callbacks:

| Callback | When it runs | What it returns |
| --- | --- | --- |
| `list` (in the template) | the client calls `listResources()` | `{ resources: [ { uri, name }, ... ] }` |
| `read` (the last argument) | the client calls `readResource({ uri })` | `{ contents: [ { uri, text } ] }` |

`read` gets the address as a `URL` (`uri.href` is the text `"note://2"`) and the values of the template: `variables.id` is `"2"`.

## createServer(notes)

**REQUIREMENT:** Return an MCP server with one resource template named `note` and the address `note://{id}`:

- **list:** one resource for every note, in order: `{ uri: "note://<id>", name: <title> }`
- **read:** `{ contents: [ { uri: <the address>, text: <the note's text> } ] }`
- An id without a note → throw an `Error` with the message `Note not found: <id>`.

**INPUT:**

```
notes: [ { id: "1", title: "Shopping", text: "Milk, bread" },
         { id: "2", title: "Ideas",    text: "Learn MCP" } ]
```

| The client calls | OUTPUT |
| --- | --- |
| `listResources()` | `resources: [ { uri: "note://1", name: "Shopping" }, { uri: "note://2", name: "Ideas" } ]` |
| `readResource({ uri: "note://2" })` | `contents: [ { uri: "note://2", text: "Learn MCP" } ]` |
| `readResource({ uri: "note://9" })` | an error with `Note not found: 9` |

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:mcp:4`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:mcp:4`, your logs are under every test, in the lines that start with `LOG:`.
