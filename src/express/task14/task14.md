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
3. Return `200` with all four fields, **always**: `totalNotes`, `private`, `team` and `byOwner`. A count with no notes is `0`, not missing. `byOwner` has only the owners that have notes.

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
| an admin, one note: `u-root`, `team` | `200` `{ "totalNotes": 1, "private": 0, "team": 1, "byOwner": { "u-root": 1 } }` |
| an admin, one note: `u-root`, `private` | `200` `{ "totalNotes": 1, "private": 1, "team": 0, "byOwner": { "u-root": 1 } }` |
| an admin, one note: `u-eve`, `team` | `200` `{ "totalNotes": 1, "private": 0, "team": 1, "byOwner": { "u-eve": 1 } }` |
| an admin, notes: `u-bob` `private`, `u-bob` `private` | `200` `{ "totalNotes": 2, "private": 2, "team": 0, "byOwner": { "u-bob": 2 } }` |
| an admin, notes: `u-bob` `team`, `u-alice` `team` | `200` `{ "totalNotes": 2, "private": 0, "team": 2, "byOwner": { "u-bob": 1, "u-alice": 1 } }` |
| Alice or Bob (not an admin) | `403` `{ "error": "Admins only" }` |

## How to check your work

1. **Tests:** `npm run test:express:14`.
2. **Manual requests:** run `npm run dev:express:14` and wait for `EXPRESS-014 running on http://localhost:3000`. It starts with the notes n1 … n5 above. Send the requests in `requests.http` or from any HTTP client, with the header `Authorization: Bearer token-root` (admin), `token-alice` or `token-bob`. Without the header you get `401`. `console.log` prints in the server's terminal, not in the response.
