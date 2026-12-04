# Delete a Note

**Task ID:** EXPRESS-016 · **Level:** 1 · **File:** `src/express/task16/task16.ts` · **Tests:** `npm run test:express:16`

Build one endpoint: `DELETE /notes/:id` removes a note from the `notes` array. `editStatus` from EXPRESS-015 is already written for you.

## Explanation

`204` means "done, and I have nothing to send back".

`notes` is a `const`, so you can't put a new array in it. You remove the note from the same array.

## DELETE /notes/:id

**REQUIREMENT:**

1. Find the note. If it doesn't exist, return `404` with `{ "error": "<any message>" }`.
2. Call `editStatus(user, note)`. If it isn't `200`, return that status with `{ "error": "<any message>" }`.
3. Remove the note from `notes` and return `204` with an empty body.

The logged-in user is `res.locals.user`. The notes:

| id | ownerId | visibility |
| --- | --- | --- |
| n1 | u-alice | private |
| n2 | u-alice | team |

| INPUT | OUTPUT |
| --- | --- |
| `DELETE /notes/n1` as Alice | `204`, empty body |
| `DELETE /notes/n1` as Alice, a second time | `404` `{ "error": "Note not found" }` |
| `DELETE /notes/n2` as Bob | `403` `{ "error": "Not your note" }` |
