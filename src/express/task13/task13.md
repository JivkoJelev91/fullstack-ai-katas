# Edit a Note

**Task ID:** EXPRESS-013 · **File:** `src/express/task13/task13.ts` · **Tests:** `npm run test:express:13` · **Server:** `npm run dev:express:13`

## REQUIREMENT

Write `PATCH /notes/:id`: find the note (missing → `404` `{ "error": "<any message>" }`), change `title`, `body` and `visibility` only if they are sent (not `undefined`), set `updatedAt` to now, and return `200` with the whole note. `id`, `ownerId` and `createdAt` never change. The note in `notes` is the real one, so changing it saves it. Login is done; you don't need the user.

## Example 1

```text
INPUT:  PATCH /notes/n2 { "title": "Renamed" }
OUTPUT: 200 { "id": "n2", "ownerId": "u-alice", "title": "Renamed", "body": "shared", "visibility": "team",
              "createdAt": "2026-03-01T10:01:00.000Z", "updatedAt": "<now>" }
```

## Example 2

```text
INPUT:  after Example 1: PATCH /notes/n2 { "body": "new body" }
OUTPUT: 200 { "id": "n2", "ownerId": "u-alice", "title": "Renamed", "body": "new body", "visibility": "team",
              "createdAt": "2026-03-01T10:01:00.000Z", "updatedAt": "<now>" }
```

**Explanation:** the title from Example 1 was saved.

## Example 3

```text
INPUT:  PATCH /notes/n2 { "body": "" }
OUTPUT: 200 { "id": "n2", "ownerId": "u-alice", "title": "Alice team", "body": "", "visibility": "team",
              "createdAt": "2026-03-01T10:01:00.000Z", "updatedAt": "<now>" }
```

**Explanation:** `""` is sent, so it is saved. With `{}` only `updatedAt` changes.

## Example 4

```text
INPUT:  PATCH /notes/n2 { "ownerId": "u-bob" }
OUTPUT: 200 { "id": "n2", "ownerId": "u-alice", "title": "Alice team", "body": "shared", "visibility": "team",
              "createdAt": "2026-03-01T10:01:00.000Z", "updatedAt": "<now>" }
```

## Example 5

```text
INPUT:  PATCH /notes/xyz
OUTPUT: 404 { "error": "Note not found" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:13` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
