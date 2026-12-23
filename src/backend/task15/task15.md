# Document Upload

**Task ID:** BACKEND-015 · **File:** `src/backend/task15/task15.ts` · **Tests:** `npm run test:backend:15` · **Server:** `npm run dev:backend:15`

## REQUIREMENT

Reading a document takes time, so the endpoint only checks it, queues it and answers at once. Write `POST /documents` (body `{ type, content }`): `type` is not `"text"` → `415`; `content` longer than 20 characters → `413`; otherwise add `content` to `queue` and return `202`. Every response body is `{}`.

## Example 1

```text
INPUT:  queue = []
        POST /documents { "type": "text", "content": "Cats purr." }
OUTPUT: 202 {}      (queue after it: ["Cats purr."])
```

## Example 2

```text
INPUT:  queue = []
        POST /documents { "type": "video", "content": "Cats purr." }
OUTPUT: 415 {}      (queue after it: [])
```

## Example 3

```text
INPUT:  queue = []
        POST /documents { "type": "text", "content": "A text with more than 20 characters" }
OUTPUT: 413 {}      (queue after it: [])
```

## Try it by hand

Not part of the task. Run `npm run dev:backend:15` and send the requests in `requests.http`; `GET /queue` shows the queue.
