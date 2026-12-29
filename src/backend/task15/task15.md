# Document Upload

**Task ID:** BACKEND-015 · **File:** `src/backend/task15/task15.ts` · **Tests:** `npm run test:backend:15` · **Server:** `npm run dev:backend:15`

## REQUIREMENT

Reading a document takes time, so the endpoint only checks it, puts it in a queue for later and answers at once. Write `POST /documents` with the body `{ type, content }`. The checks go in this order:

1. `type` is not `"text"` → status `415` (Unsupported Media Type), body `{}`.
2. `content` is longer than 20 characters → status `413` (Content Too Large), body `{}`.
3. Otherwise add `content` at the end of `queue` and answer status `202` (Accepted: saved, will be done later) with the body `{ position }`: how many documents are in `queue` now, counting this one.

`queue` comes from the caller (the tests or `server.ts`) and already has documents in it. `res.status(415).json({})` sends a status with a body.

## Example 1

```text
BEFORE the request:
  queue = ["Old doc."]

INPUT:  POST /documents { "type": "text", "content": "Cats purr." }
OUTPUT: 202 { "position": 2 }
```

**Explanation:** "Cats purr." is a text of 10 characters, so it goes after "Old doc.". `queue` is now `["Old doc.", "Cats purr."]`.

## Example 2

```text
BEFORE the request:
  queue = ["Old doc.", "Dogs bark."]

INPUT:  POST /documents { "type": "text", "content": "Birds sing." }
OUTPUT: 202 { "position": 3 }
```

**Explanation:** there were 2 documents, so the new one is the third.

## Example 3

```text
BEFORE the request:
  queue = ["Old doc."]

INPUT:  POST /documents { "type": "video", "content": "Cats purr." }
OUTPUT: 415 {}
```

**Explanation:** only `"text"` is accepted. Nothing is added.

## Example 4

```text
BEFORE the request:
  queue = ["Old doc."]

INPUT:  POST /documents { "type": "text", "content": "Twenty-one characters" }
OUTPUT: 413 {}
```

**Explanation:** "Twenty-one characters" has 21 characters, more than 20. Nothing is added.

## Example 5

```text
BEFORE the request:
  queue = ["Old doc."]

INPUT:  POST /documents { "type": "text", "content": "Exactly twenty chars" }
OUTPUT: 202 { "position": 2 }
```

**Explanation:** exactly 20 characters is not longer than 20, so it is accepted.

## Example 6

```text
BEFORE the request:
  queue = ["Old doc."]

INPUT:  POST /documents { "type": "video", "content": "Twenty-one characters" }
OUTPUT: 415 {}
```

**Explanation:** both are wrong; the type is checked first, so `415`.

## Try it by hand

Not part of the task. Run `npm run dev:backend:15` and send the requests in `requests.http`. The server starts with `queue = ["Old doc."]`; `GET /queue` shows the queue. The queue keeps its documents until the server restarts, so a second `POST` gets the next position.
