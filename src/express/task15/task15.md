# Who Can Edit a Note

**Task ID:** EXPRESS-015 · **File:** `src/express/task15/task15.ts` · **Tests:** `npm run test:express:15` · **Server:** `npm run dev:express:15`

## REQUIREMENT

Write `editStatus(user, note)`; the `PATCH` endpoint is done and uses it. The user can't see the note (`canSee` is in the starter) → `404`. Sees it but is not the owner and not an admin → `403`. Owner or admin → `200`.

Notes in every example: n1 (u-alice, private), n2 (u-alice, team).

## Example 1

```text
INPUT:  user = Bob, note = n1
OUTPUT: 404
```

**Explanation:** Alice's private note: Bob must not learn it exists.

## Example 2

```text
INPUT:  user = Bob, note = n2
OUTPUT: 403
```

**Explanation:** a team note: Bob sees it, but it is Alice's.

## Example 3

```text
INPUT:  user = Alice, note = n1
OUTPUT: 200
```

## Example 4

```text
INPUT:  user = Root (admin), note = n1
OUTPUT: 200
```

## Try it by hand

Not part of the task. Run `npm run dev:express:15` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
