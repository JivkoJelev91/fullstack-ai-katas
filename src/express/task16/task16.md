# Delete a Note

**Task ID:** EXPRESS-016 · **File:** `src/express/task16/task16.ts` · **Tests:** `npm run test:express:16` · **Server:** `npm run dev:express:16`

## REQUIREMENT

Write `DELETE /notes/:id`: missing note → `404`. `editStatus(user, note)` (ready, from EXPRESS-015) is not `200` → that status. Errors are `{ "error": "<any message>" }`. Otherwise remove the note from the same `notes` array (it is a `const`) and return `204` with an empty body. The user is `res.locals.user`.

Notes in every example: n1 (u-alice, private), n2 (u-alice, team).

## Example 1

```text
INPUT:  DELETE /notes/n1 as Alice
OUTPUT: 204 (empty body)
```

## Example 2

```text
INPUT:  after Example 1: DELETE /notes/n1 as Alice
OUTPUT: 404 { "error": "Note not found" }
```

## Example 3

```text
INPUT:  DELETE /notes/n2 as Bob
OUTPUT: 403 { "error": "Not your note" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:16` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
