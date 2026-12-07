# Centralized Error Handling

**Task ID:** BACKEND-002 · **Level:** 1 · **File:** `src/backend/task2/task2.ts` · **Tests:** `npm run test:backend:2`

Routes just `throw`, and one function turns every error into a response. You write that function. The rest of the app is done: you do not write any route. The only route is `GET /conversations/:id`, already in `createApp`.

## Explanation

When a route throws, Express looks for an **error handler**. This is a middleware with 4 parameters, and the first one is the error.

Some errors are for the client ("Title too long"). Others have secrets inside (the name of a server), and the client must not see them. `instanceof` tells you which kind it is.

## errorHandler

**REQUIREMENT:**

1. If the error is an `AppError`, return its `status` and `{ "error": <its message> }`. `NotFoundError` and `BadRequestError` are `AppError`s too.
2. Any other error: return `500` and `{ "error": "Internal server error" }`. The client must not see the real message.

| INPUT: the route throws | OUTPUT |
| --- | --- |
| `new NotFoundError("Conversation not found")` | `404` `{ "error": "Conversation not found" }` |
| `new BadRequestError("Title too long")` | `400` `{ "error": "Title too long" }` |
| `new AppError(409, "Already exists")` | `409` `{ "error": "Already exists" }` |
| `new Error("connection to db-prod-7 failed")` | `500` `{ "error": "Internal server error" }` |

The tests send each error in this table to `errorHandler` through a small app with one route that only throws it. In the real app only two of them can happen: `NotFoundError` (no such conversation) and the plain `Error` (the repository fails).

## Try it by hand

1. Run `npm run dev:backend:2` and wait for `BACKEND-002 running on http://localhost:3000`.
2. Send these requests: click **Send Request** in `requests.http` (VS Code extension "REST Client"), or open the URL in the browser.

| INPUT | What happens | OUTPUT when you are done |
| --- | --- | --- |
| `GET http://localhost:3000/conversations/c1` | `c1` exists | `200` `{ "id": "c1", "title": "Trip ideas" }` |
| `GET http://localhost:3000/conversations/xyz` | any id other than `c1` and `broken` does not exist, so the route throws `NotFoundError` | `404` `{ "error": "Conversation not found" }` |
| `GET http://localhost:3000/conversations/broken` | the repository throws `new Error("connection to db-prod-7 failed")` | `500` `{ "error": "Internal server error" }` |
| `GET http://localhost:3000/nothing-here` | no such route, `notFoundHandler` answers (already done) | `404` `{ "error": "Not found" }` |

The `400` and `409` rows cannot be sent by hand; only the tests check them. `console.log` prints in the server's terminal, not in the response. While `errorHandler` still throws "Not implemented", the server answers `500` `{ "unhandledError": ... }`.
