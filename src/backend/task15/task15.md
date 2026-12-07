# Document Upload

**Task ID:** BACKEND-015 · **Level:** 1 · **File:** `src/backend/task15/task15.ts` · **Tests:** `npm run test:backend:15`

Reading a document takes time. So the endpoint only checks it, puts it in a queue, and answers right away.

## POST /documents

**REQUIREMENT:** The body has `type` and `content`.

1. If `type` is not `"text"`, return `415` (wrong type).
2. If `content` is longer than 20 characters, return `413` (too big).
3. Otherwise add `content` to `queue` and return `202` (accepted, will be done later).

Every response has an empty JSON body: `res.status(202).json({})`.

| INPUT | OUTPUT | `queue` after it |
| --- | --- | --- |
| `{ "type": "text", "content": "Cats purr." }` | `202` | `["Cats purr."]` |
| `{ "type": "video", "content": "Cats purr." }` | `415` | `[]` |
| `{ "type": "text", "content": "A text with more than 20 characters" }` | `413` | `[]` |

## Try it by hand

Run `npm run dev:backend:15` and wait for `BACKEND-015 running on http://localhost:3000`. The queue starts empty. `GET /queue` (only in `server.ts`) shows what is in it. Send the requests in `requests.http`. `console.log` prints in the server's terminal, not in the response.
