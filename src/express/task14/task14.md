# Admin Stats

**Task ID:** EXPRESS-014 · **Level:** 1 · **File:** `src/express/task14/task14.ts` · **Tests:** `npm run test:express:14`

Build one endpoint: `GET /admin/stats` counts the notes in the `notes` array. **There is a login, and it is done for you:** the logged-in user is `res.locals.user`.

## Explanation

Statistics are numbers about all the data. Here you go through the notes once and count them in different ways.

`byOwner` is an object. Its keys are the owners, and you don't know them before you read the notes.

## GET /admin/stats

**REQUIREMENT:**

1. If the user's `role` is not `"admin"`, return `403` with `{ "error": "<any message>" }`.
2. Count all notes, the `private` ones, the `team` ones, and the notes of every owner.
3. Return `200` with the counts.

**INPUT:** an admin sends `GET /admin/stats`, and the notes are

| id | ownerId | visibility |
| --- | --- | --- |
| n1 | u-alice | private |
| n2 | u-alice | team |
| n3 | u-bob | private |
| n4 | u-bob | team |
| n5 | u-alice | private |

**OUTPUT:**

```http
200 OK
{ "totalNotes": 5, "private": 3, "team": 2, "byOwner": { "u-alice": 3, "u-bob": 2 } }
```

| INPUT | OUTPUT |
| --- | --- |
| an admin, no notes | `200` `{ "totalNotes": 0, "private": 0, "team": 0, "byOwner": {} }` |
| Alice (not an admin) | `403` `{ "error": "Admins only" }` |
