# Read Tasks

**Task ID:** EXPRESS-002 · **File:** `src/express/task2/task2.ts` · **Tests:** `npm run test:express:2` · **Server:** `npm run dev:express:2`

## REQUIREMENT

Write two handlers. `GET /tasks` returns all tasks in the order they were added, inside `{ "data": [...] }`, each the full stored task. With `?status=todo` (or `in_progress`, `done`) only the tasks with that status; any other value, also empty, → `400` `{ "error": "<any message>" }`. `GET /tasks/:id` returns that task, or `404` `{ "error": "<any message>" }`. The starter puts `initialTasks` into `tasks`.

The app in every example starts with `t1` "Write notes" (todo), `t2` "Buy milk" (done), `t3` "Call mom" (todo); `…` = the other fields.

## Example 1

```text
INPUT:  GET /tasks
OUTPUT: 200 { "data": [ { "id": "t1", … }, { "id": "t2", … }, { "id": "t3", … } ] }
```

## Example 2

```text
INPUT:  GET /tasks?status=todo
OUTPUT: 200 { "data": [ { "id": "t1", … }, { "id": "t3", … } ] }
```

## Example 3

```text
INPUT:  GET /tasks?status=in_progress
OUTPUT: 200 { "data": [] }
```

**Explanation:** a valid status with no tasks. An app with no tasks gives `{ "data": [] }` too.

## Example 4

```text
INPUT:  GET /tasks?status=finished   (or ?status=)
OUTPUT: 400 { "error": "Invalid status" }
```

## Example 5

```text
INPUT:  GET /tasks/t2
OUTPUT: 200 { "id": "t2", "title": "Buy milk", "priority": "medium", "status": "done", "createdAt": "…", "updatedAt": "…" }
```

## Example 6

```text
INPUT:  GET /tasks/xyz
OUTPUT: 404 { "error": "Task not found" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:2` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
