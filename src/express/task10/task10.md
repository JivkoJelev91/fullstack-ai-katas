# Login with a Bearer Token

**Task ID:** EXPRESS-010 · **File:** `src/express/task10/task10.ts` · **Tests:** `npm run test:express:10` · **Server:** `npm run dev:express:10`

## REQUIREMENT

Write a login middleware for `GET /me` and two routes. The token comes as `Authorization: Bearer <token>` (`req.headers.authorization`). No header or not `Bearer <token>` → `401` without calling `verify`. `await deps.tokens.verify(token)` (only the token): `null` → `401`; throws → `503` without the original message; a user → `res.locals.user` and `next()`. Errors are `{ "error": "<any message>" }`. `GET /health` (no login) → `200` `{ "status": "ok" }`. `GET /me` → `200` the user.

Tokens in every example: `token-alice` → `{ "id": "u-alice", "role": "member" }`, `token-root` → `{ "id": "u-root", "role": "admin" }`, anything else → `null`.

## Example 1

```text
INPUT:  GET /me, Authorization: Bearer token-alice
OUTPUT: 200 { "id": "u-alice", "role": "member" }
```

## Example 2

```text
INPUT:  GET /health
OUTPUT: 200 { "status": "ok" }
```

## Example 3

```text
INPUT:  GET /me without Authorization   (or Authorization: Basic abc)
OUTPUT: 401 { "error": "Missing token" }
```

## Example 4

```text
INPUT:  GET /me, Authorization: Bearer expired
OUTPUT: 401 { "error": "Invalid token" }
```

## Example 5

```text
INPUT:  GET /me, Authorization: Bearer token-alice, while the login service is down (verify throws)
OUTPUT: 503 { "error": "Try again later" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:10` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
