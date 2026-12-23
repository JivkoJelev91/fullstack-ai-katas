# Authentication Middleware

**Task ID:** BACKEND-007 · **File:** `src/backend/task7/task7.ts` · **Tests:** `npm run test:backend:7` · **Server:** `npm run dev:backend:7`

## REQUIREMENT

Write `requireAuth(verifier)`, a middleware for protected routes. The header must be exactly `Bearer <token>` with a non-empty token; otherwise answer `401` `{ "error": "..." }` without calling `verify`. Then `await verifier.verify(token)` (only the token): a user → save it as `res.locals.user` and call `next()`; `null` → `401`. Always do exactly one: answer or `next()`. The starter's `GET /me` returns `res.locals.user`.

## Example 1

```text
INPUT:  verifier = verify("good-token") returns { id: "u1", email: "ana@example.com" }, any other token → null
        GET /me, Authorization: Bearer good-token
OUTPUT: 200 { "id": "u1", "email": "ana@example.com" }
```

**Explanation:** `verify("good-token")` gives Ana.

## Example 2

```text
INPUT:  verifier = same as Example 1
        GET /me, Authorization: Bearer expired-token
OUTPUT: 401 { "error": "Invalid token" }
```

**Explanation:** `verify` gives `null`.

## Example 3

```text
INPUT:  verifier = same as Example 1
        GET /me, no Authorization header
OUTPUT: 401 { "error": "Missing token" }
```

**Explanation:** no token, so `verify` is not called.

## Example 4

```text
INPUT:  verifier = same as Example 1
        GET /me, Authorization: "Bearer "   (or "Bearer", "Basic YW5hOnB3", "Token good-token", "good-token")
OUTPUT: 401 { "error": "Missing token" }
```

**Explanation:** not `Bearer` + space + a token, so `verify` is not called. The `error` text can be anything.

## Try it by hand

Not part of the task. Run `npm run dev:backend:7` and send the requests in `requests.http`. `good-token` is Ana; every other token is invalid.
