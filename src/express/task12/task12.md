# Who Can See a Note

**Task ID:** EXPRESS-012 · **File:** `src/express/task12/task12.ts` · **Tests:** `npm run test:express:12` · **Server:** `npm run dev:express:12`

## REQUIREMENT

Login is done (`res.locals.user`). A user can see a note when they own it, or it is `"team"`, or they are `"admin"`. Write `GET /notes` (`200` `{ "data": [...] }`, the notes the user can see, in the order added) and `GET /notes/:id` (`200` the note; missing or not visible → `404` `{ "error": "<any message>" }`, so Bob doesn't learn the note exists).

Notes in every example: n1 (u-alice, private), n2 (u-alice, team), n3 (u-bob, private), n4 (u-bob, team).

## Example 1

```text
INPUT:  GET /notes, Authorization: Bearer token-bob
OUTPUT: 200 { "data": [ n2, n3, n4 ] }
```

**Explanation:** n2 and n4 are team notes, n3 is his. Alice sees n1, n2, n4; root (admin) sees all.

## Example 2

```text
INPUT:  GET /notes/n2, Authorization: Bearer token-bob
OUTPUT: 200 { "id": "n2", "ownerId": "u-alice", "title": "Alice team", "body": "shared", "visibility": "team",
              "createdAt": "2026-03-01T10:01:00.000Z", "updatedAt": "2026-03-01T10:01:00.000Z" }
```

## Example 3

```text
INPUT:  GET /notes/n1, Authorization: Bearer token-bob
OUTPUT: 404 { "error": "Note not found" }
```

**Explanation:** Alice's private note looks the same as a missing one (`GET /notes/xyz` is also 404).

## Try it by hand

Not part of the task. Run `npm run dev:express:12` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
