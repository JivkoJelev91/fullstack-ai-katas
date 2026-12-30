# The List of All Notes

**Task ID:** MCP-007 · **File:** `src/mcp/task7/task7.ts` · **Tests:** `npm run test:mcp:7` · **Try:** F5 or `npm run try:mcp:7`

## REQUIREMENT

In MCP-004 an app can read `note://2`, but only if it already knows this address. So a template has a second function, `list`: it tells the app which **resources** there are. The app shows the names, the person picks one, and then the app reads its address.

The server from MCP-004 is ready in the starter. Write `listNotes(notes)`, which the template calls for `list`. It returns `{ resources: [...] }` with one item for every note, in the order of `notes`:

- `uri`: the address of the note, `note://<its id>`;
- `name`: the title of the note.

The text of the note is not in the list: the app reads it later, only when it is needed. The SDK adds the `description` to every item for you.

## What you get

- `notes`: the list of all notes, each with `id`, `title` and `text`.

Each example is a new server with these `notes`. An app connects to it and asks for the list. OUTPUT is what the app gets.

## Example 1

```text
INPUT:  notes = [ { id: "1", title: "Shopping", text: "Milk, bread" },
                  { id: "2", title: "Ideas", text: "Learn MCP" } ]
OUTPUT: { resources: [ { uri: "note://1", name: "Shopping", description: "A note" },
                       { uri: "note://2", name: "Ideas", description: "A note" } ] }
```

**Explanation:** two notes, so two addresses with their titles.

## Example 2

```text
INPUT:  notes = [ { id: "7", title: "Trip", text: "Pack the tent" },
                  { id: "3", title: "Books", text: "Read more" },
                  { id: "abc", title: "Gifts", text: "A pen for Ann" } ]
OUTPUT: { resources: [ { uri: "note://7", name: "Trip", description: "A note" },
                       { uri: "note://3", name: "Books", description: "A note" },
                       { uri: "note://abc", name: "Gifts", description: "A note" } ] }
```

**Explanation:** the order is the one of `notes`, not the order of the ids or of the titles.

## Example 3

```text
INPUT:  notes = []
OUTPUT: { resources: [] }
```

**Explanation:** there are no notes, so the list is empty.

## See your logs

Put `console.log` anywhere in `task7.ts`, then run `npm run try:mcp:7` (or open `task7.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:mcp:7 2`.
