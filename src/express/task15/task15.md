# Who Can Edit a Note

**Task ID:** EXPRESS-015 · **Level:** 1 · **File:** `src/express/task15/task15.ts` · **Tests:** `npm run test:express:15`

Not everyone may change every note. Write one function that decides. The `PATCH` endpoint is already done and uses it.

## editStatus(user, note)

**REQUIREMENT:** Return the status code for this user and this note:

| When | Return |
| --- | --- |
| The user can't see the note (`canSee` is in the starter) | `404` |
| The user sees it, but is not its owner and not an admin | `403` |
| The user is its owner or an admin | `200` |

The notes:

| id | ownerId | visibility |
| --- | --- | --- |
| n1 | u-alice | private |
| n2 | u-alice | team |

| INPUT: user | INPUT: note | OUTPUT | Why |
| --- | --- | --- | --- |
| Bob | n1 | `404` | Alice's private note. Bob must not know that it exists. |
| Bob | n2 | `403` | A team note: Bob sees it, but it is Alice's. |
| Alice | n1 | `200` | It is hers. |
| Root (admin) | n1 | `200` | An admin may change everything. |

## Try it by hand

Run `npm run dev:express:15` and wait for `EXPRESS-015 running on http://localhost:3000`. It starts with the notes n1 and n2 above. Send the requests in `requests.http`. `console.log` prints in the server's terminal, not in the response.
