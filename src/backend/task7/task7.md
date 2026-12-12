# Authentication Middleware

**Task ID:** BACKEND-007 · **Level:** 1 · **File:** `src/backend/task7/task7.ts` · **Tests:** `npm run test:backend:7`

Protected routes need to know who is calling. The client sends a token in the `Authorization` header, and a middleware checks it before the route runs. Write `requireAuth(verifier)`.

How a token is checked is not this task's job: the app receives a `TokenVerifier`. The starter has a `GET /me` route that uses your middleware and returns `res.locals.user`.

## requireAuth(verifier)

The middleware runs before `/me`. For every request it does **one** of two things:

- **Lets the request through:** saves the user as `res.locals.user` and calls `next()`. Then `/me` answers with that user.
- **Stops the request:** answers `401` with a body `{ "error": "..." }` (any text) and does **not** call `next()`.

It must always do exactly one of the two. If it does neither, the request never gets an answer. After it stops the request, the function must end there: a second answer to the same request is an error ("Cannot set headers after they are sent to the client").

**REQUIREMENT:** go through these steps in order.

1. **Find the token.** The header must be exactly `Bearer <token>`: the word `Bearer`, a space, then a token that is not empty. The token is only the part after `Bearer `. If there is no token, stop the request now. Don't call `verify`.
2. **Check the token.** Call `await verifier.verify(token)` with only the token, for example `"good-token"`, not `"Bearer good-token"`.
3. **Decide.** `verify` gives a user: let the request through. `verify` gives `null`: stop the request.

`res.locals` is an object Express keeps for one request. Middleware put data there for the handlers that run after them.

**Examples:** every case the tests check.

| `Authorization` header | Token | `verify` is called? | Response |
| --- | --- | --- | --- |
| `Bearer good-token` | `good-token` | yes, `verify("good-token")` → Ana | `200` `{ "id": "u1", "email": "ana@example.com" }` |
| `Bearer expired-token` | `expired-token` | yes, `verify("expired-token")` → `null` | `401` `{ "error": "Invalid token" }` |
| (no header) | none | **no** | `401` `{ "error": "Missing token" }` |
| `Bearer ` (nothing after the space) | none | **no** | `401` `{ "error": "Missing token" }` |
| `Bearer` | none | **no** | `401` `{ "error": "Missing token" }` |
| `Basic YW5hOnB3` | none (not `Bearer`) | **no** | `401` `{ "error": "Missing token" }` |
| `Token good-token` | none (not `Bearer`) | **no** | `401` `{ "error": "Missing token" }` |
| `good-token` | none (no `Bearer`) | **no** | `401` `{ "error": "Missing token" }` |

The text after `"error"` can be anything: `"Missing token"` and `"Invalid token"` are only examples.

## How to check your work

Run `npm run test:backend:7`.

## Rules

- Edit only `task7.ts`.

## Try it by hand

Run `npm run dev:backend:7` and wait for `BACKEND-007 running on http://localhost:3000`. `good-token` is Ana (`u1`). Every other token is invalid: `verify` returns `null`. Send the requests in `requests.http`. `console.log` prints in the server's terminal, not in the response.
