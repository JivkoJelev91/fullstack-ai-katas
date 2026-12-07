# Validation Middleware

**Task ID:** BACKEND-001 · **Level:** 1 · **File:** `src/backend/task1/task1.ts` · **Tests:** `npm run test:backend:1`

Write `validateBody(schema)`: an Express middleware that checks `req.body` with a Zod schema before the route handler runs. Every route can then reuse it instead of repeating validation code.

The starter already has the app, the `CreateConversationSchema` and a `POST /conversations` route that uses your middleware and returns `req.body`.

## Explanation

A **middleware** is a function that runs before the handler. It has two choices: send a response (and the handler never runs), or call `next()` to let the request through.

This way the check is written once and every route can use it.

`schema.safeParse(value)` checks a value and doesn't throw. It tells you if the value is good, and which fields are wrong.

## validateBody(schema)

**REQUIREMENT:**

- If `req.body` is valid: replace `req.body` with the **parsed** data (defaults filled in, unknown fields removed) and call `next()`.
- If it is invalid: respond `400` with `{ "error": "<any message>", "fields": [...] }` and do **not** call `next()`, so the handler never runs.
- `fields` lists the names of the invalid fields.
- It works with **any** schema passed to it, not only `CreateConversationSchema`.
- Nothing may throw after `next()`.

**INPUT:** valid, without `model`

```http
POST /conversations
{ "title": "Trip ideas", "extra": 1 }
```

**OUTPUT:** `model` got its default, `extra` was removed

```http
201 Created
{ "title": "Trip ideas", "model": "fast" }
```

**INPUT:** two invalid fields

```http
POST /conversations
{ "title": "", "model": "huge" }
```

**OUTPUT:**

```http
400 Bad Request
{ "error": "Validation failed", "fields": ["title", "model"] }
```

**INPUT:** another route, `validateBody(z.object({ name: z.string() }))`

```http
POST /items
{ "name": 42 }
```

**OUTPUT:**

```http
400 Bad Request
{ "error": "Validation failed", "fields": ["name"] }
```

**INPUT:** the same route, valid body

```http
POST /items
{ "name": "Pen" }
```

**OUTPUT:** the handler runs

```http
201 Created
{ "name": "Pen" }
```

## How to check your work

Run `npm run test:backend:1`. A failed test names the rule it checks and shows what your app returned. For a `500`, it shows the error your code threw.

## Rules

- Edit only `task1.ts`.

## Try it by hand

Run `npm run dev:backend:1` and wait for `BACKEND-001 running on http://localhost:3000`. It has the `POST /conversations` route from the starter. Send the requests in `requests.http`. `console.log` prints in the server's terminal, not in the response.
