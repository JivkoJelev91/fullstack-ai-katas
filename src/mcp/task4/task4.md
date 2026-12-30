# Notes as Resources

**Task ID:** MCP-004 · **File:** `src/mcp/task4/task4.ts` · **Tests:** `npm run test:mcp:4` · **Try:** F5 or `npm run try:mcp:4`

## REQUIREMENT

A tool is something the model *does*. A **resource** is something the app can *read*, and it has an address (a URI), like `note://2`. Nobody registers a hundred notes one by one: you register one **template**, `note://{id}`, for all of them.

Write the inside of `createServer(notes)`: register one resource with

- the name `"note"`, the template `"note://{id}"` and the description `"A note"`;
- a function that reads one note. It is called with the address that the app asked for. Find the note with this id and return `{ contents: [{ uri: <the address as text>, text: <the note's text> }] }`. No note has this id → throw `Error("Note not found: <id>")`; the app gets this error.

The starter shows how a template is registered, with cities instead of notes.

## What you get

- `notes`: the list of all notes, each with `id`, `title` and `text`.

Each example is a new server with these `notes`. An app connects to it and reads the address `uri`. OUTPUT is what the app gets.

## Example 1

```text
INPUT:  notes = [ { id: "1", title: "Shopping", text: "Milk, bread" },
                  { id: "2", title: "Ideas", text: "Learn MCP" } ]
        uri   = "note://2"
OUTPUT: { contents: [ { uri: "note://2", text: "Learn MCP" } ] }
```

**Explanation:** the part in the place of `{id}` is `"2"`, so the app gets the text of the note with id 2.

## Example 2

```text
INPUT:  notes = [ { id: "abc", title: "Trip", text: "Pack the tent" } ], uri = "note://abc"
OUTPUT: { contents: [ { uri: "note://abc", text: "Pack the tent" } ] }
```

**Explanation:** an id can be any text, not only a number.

## Example 3

```text
INPUT:  notes = [ { id: "1", title: "Shopping", text: "Milk, bread" },
                  { id: "2", title: "Ideas", text: "Learn MCP" } ]
        uri   = "note://9"
OUTPUT: throws Error("Note not found: 9")
```

**Explanation:** no note has the id 9.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:mcp:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:mcp:4 2`.
