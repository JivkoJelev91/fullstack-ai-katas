# Validation Middleware

**Task ID:** BACKEND-001 · **File:** `src/backend/task1/task1.ts` · **Tests:** `npm run test:backend:1` · **Server:** `npm run dev:backend:1`

## REQUIREMENT

A middleware runs before the route handler: it either sends a response, or calls `next()` to let the request through. Write `validateBody(schema)`: check `req.body` with `schema.safeParse`. Valid → replace `req.body` with the parsed data (defaults filled in, unknown fields removed) and call `next()`. Invalid → respond `400` `{ "error": "<any message>", "fields": [<names of the invalid fields>] }` and don't call `next()`. It must work with any schema. The app and `POST /conversations` (returns `req.body` with `201`) are in the starter.

## Example 1

```text
INPUT:  schema = CreateConversationSchema (in the starter: title 1-100 characters, model "fast" or "smart", default "fast")
        POST /conversations { "title": "Trip ideas", "extra": 1 }
OUTPUT: 201 { "title": "Trip ideas", "model": "fast" }
```

**Explanation:** valid; `model` got its default and `extra` was removed.

## Example 2

```text
INPUT:  schema = same as Example 1
        POST /conversations { "title": "", "model": "huge" }
OUTPUT: 400 { "error": "Validation failed", "fields": ["title", "model"] }
```

**Explanation:** both fields are wrong, so the handler never runs.

## Example 3

```text
INPUT:  schema = z.object({ name: z.string() })
        POST /items { "name": 42 }
OUTPUT: 400 { "error": "Validation failed", "fields": ["name"] }
```

**Explanation:** another schema works the same way.

## Example 4

```text
INPUT:  schema = same as Example 3
        POST /items { "name": "Pen" }
OUTPUT: 201 { "name": "Pen" }
```

## Try it by hand

Not part of the task. Run `npm run dev:backend:1` and send the requests in `requests.http`. `console.log` prints in the server's terminal.
