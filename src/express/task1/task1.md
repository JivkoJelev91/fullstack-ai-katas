# Create a Task

**Task ID:** EXPRESS-001 · **File:** `src/express/task1/task1.ts` · **Tests:** `npm run test:express:1` · **Server:** `npm run dev:express:1`

## REQUIREMENT

Write the `POST /tasks` handler: validate the body, build the task, save it in `tasks` (in the starter) and return it with `201`. The client sends `title` (required, non-empty string) and optionally `priority` (`"low"`, `"medium"`, `"high"`; default `"medium"`). The server sets `id` (new unique id), `status: "todo"`, `createdAt` (now, ISO string) and `updatedAt` (same as `createdAt`), and ignores every other field. Invalid body → `400` `{ "error": "<any message>" }`, nothing saved.

## Example 1

```text
INPUT:  POST /tasks { "title": "Write notes", "priority": "high" }
OUTPUT: 201 { "id": "3f2a9c1e-…", "title": "Write notes", "priority": "high", "status": "todo",
              "createdAt": "2026-03-01T10:00:00.000Z", "updatedAt": "2026-03-01T10:00:00.000Z" }
```

## Example 2

```text
INPUT:  POST /tasks { "title": "Buy milk" }
OUTPUT: 201 { "id": "8c41d7b2-…", "title": "Buy milk", "priority": "medium", "status": "todo", … }
```

**Explanation:** no priority, so `"medium"`.

## Example 3

```text
INPUT:  POST /tasks { "title": "Sneaky", "id": "my-id", "status": "done" }
OUTPUT: 201 { "id": "a7e0f513-…", "title": "Sneaky", "priority": "medium", "status": "todo", … }
```

**Explanation:** `id` and `status` are set by the server, so the client's values are ignored.

## Example 4

```text
INPUT:  POST /tasks {}   (or { "title": "" }, { "title": 42 }, { "title": "X", "priority": "urgent" })
OUTPUT: 400 { "error": "Title is required" }
```

**Explanation:** the `error` text can be anything; the tests check the status and that `error` is a string.

## Try it by hand

Not part of the task. Run `npm run dev:express:1` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
