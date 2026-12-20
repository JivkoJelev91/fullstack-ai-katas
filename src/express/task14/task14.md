# Admin Stats

**Task ID:** EXPRESS-014 · **File:** `src/express/task14/task14.ts` · **Tests:** `npm run test:express:14` · **Server:** `npm run dev:express:14`

## REQUIREMENT

Write `GET /admin/stats`. The user (`res.locals.user`) is not `"admin"` → `403` `{ "error": "<any message>" }`. Otherwise `200` with all four fields, always: `totalNotes`, `private`, `team` (a count with no notes is `0`, not missing) and `byOwner` (owner → count, only owners with notes; you don't know the owners before reading the notes).

## Example 1

```text
INPUT:  GET /admin/stats as an admin; notes: n1 u-alice private, n2 u-alice team, n3 u-bob private, n4 u-bob team, n5 u-alice private
OUTPUT: 200 { "totalNotes": 5, "private": 3, "team": 2, "byOwner": { "u-alice": 3, "u-bob": 2 } }
```

## Example 2

```text
INPUT:  GET /admin/stats as an admin; no notes
OUTPUT: 200 { "totalNotes": 0, "private": 0, "team": 0, "byOwner": {} }
```

## Example 3

```text
INPUT:  GET /admin/stats as an admin; one note: u-eve team
OUTPUT: 200 { "totalNotes": 1, "private": 0, "team": 1, "byOwner": { "u-eve": 1 } }
```

**Explanation:** `private` is 0, not missing.

## Example 4

```text
INPUT:  GET /admin/stats as an admin; notes: u-bob team, u-alice team
OUTPUT: 200 { "totalNotes": 2, "private": 0, "team": 2, "byOwner": { "u-bob": 1, "u-alice": 1 } }
```

## Example 5

```text
INPUT:  GET /admin/stats as Alice or Bob
OUTPUT: 403 { "error": "Admins only" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:14` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
