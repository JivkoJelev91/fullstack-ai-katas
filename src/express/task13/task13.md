# Edit a Note

**Task ID:** EXPRESS-013 · **Level:** 1 · **File:** `src/express/task13/task13.ts` · **Tests:** `npm run test:express:13`

Build one endpoint: `PATCH /notes/:id` changes a note. The notes are in the `notes` array. **There is a login, and it is done for you.** You don't need the user in this task.

## Explanation

`PATCH` changes only a part of something. What the client doesn't send stays as it was, and in `req.body` it is `undefined`.

The `notes` array is your database. The note you find in it is the real one, not a copy, so a change in it is already saved.

## PATCH /notes/:id

**REQUIREMENT:**

1. Find the note. If it doesn't exist, return `404` with `{ "error": "<any message>" }`.
2. Change `title`, `body` and `visibility`, but only the ones that are sent. Save them in the note.
3. Set `updatedAt` to the current time.
4. Return `200` with the whole note.

**INPUT:**

```http
PATCH /notes/n2
Authorization: Bearer token-alice
{ "title": "Renamed" }
```

**OUTPUT:** only `title` and `updatedAt` are new

```http
200 OK
{ "id": "n2", "ownerId": "u-alice", "title": "Renamed", "body": "shared", "visibility": "team",
  "createdAt": "2026-03-01T10:01:00.000Z", "updatedAt": "<current time>" }
```

**INPUT:** a second request, after the first one

```http
PATCH /notes/n2
Authorization: Bearer token-alice
{ "body": "new body" }
```

**OUTPUT:** the title is still `Renamed`, because it was saved

```http
200 OK
{ "id": "n2", "ownerId": "u-alice", "title": "Renamed", "body": "new body", "visibility": "team",
  "createdAt": "2026-03-01T10:01:00.000Z", "updatedAt": "<current time>" }
```

| Input | Output |
| --- | --- |
| `PATCH /notes/xyz` | `404` `{ "error": "Note not found" }` |
| `PATCH /notes/n2` with `{ "body": "" }` | `body` is now empty |
| `PATCH /notes/n2` with `{}` | only `updatedAt` is new |
| `PATCH /notes/n2` with `{ "ownerId": "u-bob" }` | `ownerId` is still `u-alice` (`id`, `ownerId` and `createdAt` never change) |

## Try it by hand

Run `npm run dev:express:13` and wait for `EXPRESS-013 running on http://localhost:3000`. It starts with the notes from `server.ts`. Send the header `Authorization: Bearer token-alice`, `token-bob` or `token-root`. Send the requests in `requests.http`. `console.log` prints in the server's terminal, not in the response.
