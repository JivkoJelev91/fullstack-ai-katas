# Centralized Error Handling

**Task ID:** BACKEND-002 · **Level:** 1 · **File:** `src/backend/task2/task2.ts` · **Tests:** `npm run test:backend:2`

Routes just `throw`, and one function turns every error into a response. You write that function. The rest of the app is done.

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
