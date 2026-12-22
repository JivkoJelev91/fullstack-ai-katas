# Delete a Task

**Task ID:** EXPRESS-004 · **File:** `src/express/task4/task4.ts` · **Tests:** `npm run test:express:4` · **Server:** `npm run dev:express:4`

## REQUIREMENT

Write `DELETE /tasks/:id`: remove the task from `tasks` and return `204` with an empty body ("done, nothing to send back"). No such task → `404` `{ "error": "<any message>" }`.

The app in every example starts with `t1` and `t2`.

## Example 1

```text
INPUT:  DELETE /tasks/t1
OUTPUT: 204, body: ""
```

## Example 2

```text
INPUT:  DELETE /tasks/xyz
OUTPUT: 404 { "error": "Task not found" }
```

## Example 3

```text
INPUT:  DELETE /tasks/t1, then DELETE /tasks/t1 again
OUTPUT: 204, body: "", then 404 { "error": "Task not found" }
```

**Explanation:** after the first delete it is gone.

## Try it by hand

Not part of the task. Run `npm run dev:express:4` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
