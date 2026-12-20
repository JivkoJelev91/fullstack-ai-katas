# Create and List My Notes

**Task ID:** EXPRESS-011 · **File:** `src/express/task11/task11.ts` · **Tests:** `npm run test:express:11` · **Server:** `npm run dev:express:11`

## REQUIREMENT

Login is done: the user is in `res.locals.user` (tokens `token-alice` → u-alice, `token-bob` → u-bob, `token-root` → u-root admin). Write `POST /notes`: the client sends `title` (required, 1–200 characters after trimming, saved trimmed), `body` (required string, up to 10000, can be `""`), `visibility` (`"private"` | `"team"`, default `"private"`). The server sets `id`, `ownerId` (the logged-in user), `createdAt`, `updatedAt` (= `createdAt`) and ignores other fields. Save it, return `201`; invalid → `400` `{ "error": "<any message>" }`. Write `GET /notes`: `200` `{ "data": [...] }` with only the logged-in user's notes, in the order added.

## Example 1

```text
INPUT:  POST /notes, Authorization: Bearer token-alice
        { "title": "  Shopping list  ", "body": "Milk", "ownerId": "u-bob" }
OUTPUT: 201 { "id": "3f2a9c1e-…", "ownerId": "u-alice", "title": "Shopping list", "body": "Milk", "visibility": "private",
              "createdAt": "2026-03-01T10:00:00.000Z", "updatedAt": "2026-03-01T10:00:00.000Z" }
```

**Explanation:** the title is trimmed; the client's `ownerId` is ignored.

## Example 2

```text
INPUT:  POST /notes { "body": "x" }   (or { "title": "   ", "body": "x" }, { "title": "Plan" }, { "title": "Plan", "body": "x", "visibility": "public" })
OUTPUT: 400 { "error": "title is required" }
```

## Example 3

```text
INPUT:  GET /notes, Authorization: Bearer token-bob   (Bob has no notes)
OUTPUT: 200 { "data": [] }
```

**Explanation:** other users' notes are never there, even `"team"` notes.

## Try it by hand

Not part of the task. Run `npm run dev:express:11` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
