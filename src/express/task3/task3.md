# Update a Task

**Task ID:** EXPRESS-003 · **File:** `src/express/task3/task3.ts` · **Tests:** `npm run test:express:3` · **Server:** `npm run dev:express:3`

## REQUIREMENT

Write `PATCH /tasks/:id`: the body can have any of `title` (non-empty string), `priority`, `status`. Change only the fields that are sent, set `updatedAt` to now, never change `id` and `createdAt`, and return `200` with the task. No such task → `404`; a sent field is invalid → `400` and nothing changes. Errors are `{ "error": "<any message>" }`.

The app in every example starts with `{ "id": "t1", "title": "Write notes", "priority": "high", "status": "todo", "createdAt": "2026-03-01T10:00:00.000Z", "updatedAt": "2026-03-01T10:00:00.000Z" }`.

## Example 1

```text
INPUT:  PATCH /tasks/t1 { "status": "done" }
OUTPUT: 200 { "id": "t1", "title": "Write notes", "priority": "high", "status": "done",
              "createdAt": "2026-03-01T10:00:00.000Z", "updatedAt": "2026-10-30T12:00:00.000Z" }
```

**Explanation:** only `status` and `updatedAt` changed.

## Example 2

```text
INPUT:  PATCH /tasks/t1 { "title": "Write better notes", "priority": "low" }
OUTPUT: 200 { "id": "t1", "title": "Write better notes", "priority": "low", "status": "todo", … }
```

## Example 3

```text
INPUT:  PATCH /tasks/xyz { "status": "done" }
OUTPUT: 404 { "error": "Task not found" }
```

## Example 4

```text
INPUT:  PATCH /tasks/t1 { "status": "finished" }   (or { "title": "" }, { "priority": "urgent" })
OUTPUT: 400 { "error": "Invalid status" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:3` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
