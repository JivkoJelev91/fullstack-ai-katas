# Centralized Error Handling

**Task ID:** BACKEND-002 · **File:** `src/backend/task2/task2.ts` · **Tests:** `npm run test:backend:2` · **Server:** `npm run dev:backend:2`

## REQUIREMENT

Routes just `throw`, and one error handler (a middleware with 4 parameters, the first is the error) turns every error into a response. Write `errorHandler`: an `AppError` (`NotFoundError` and `BadRequestError` are `AppError`s too) → its `status` and `{ "error": <its message> }`. Any other error → `500` `{ "error": "Internal server error" }`, because its message can hold secrets. `instanceof` tells the kinds apart.

## Example 1

```text
INPUT:  the route throws new NotFoundError("Conversation not found")
OUTPUT: 404 { "error": "Conversation not found" }
```

## Example 2

```text
INPUT:  the route throws new BadRequestError("Title too long")
OUTPUT: 400 { "error": "Title too long" }
```

## Example 3

```text
INPUT:  the route throws new AppError(409, "Already exists")
OUTPUT: 409 { "error": "Already exists" }
```

## Example 4

```text
INPUT:  the route throws new Error("connection to db-prod-7 failed")
OUTPUT: 500 { "error": "Internal server error" }
```

**Explanation:** not an `AppError`, so the real message (a server name) is hidden.

## Try it by hand

Not part of the task. Run `npm run dev:backend:2` and send the requests in `requests.http`:

| Request you send | Response you get |
|---|---|
| `GET /conversations/c1` | `200 { "id": "c1", "title": "Trip ideas" }` |
| `GET /conversations/xyz` | `404 { "error": "Conversation not found" }` |
| `GET /conversations/broken` | `500 { "error": "Internal server error" }` |
