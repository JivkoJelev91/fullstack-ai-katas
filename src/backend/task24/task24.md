# Capstone 1: Chat API

**Task ID:** BACKEND-024 · **File:** `src/backend/task24/task24.ts` · **Tests:** `npm run test:backend:24` · **Server:** `npm run dev:backend:24` · **Real model:** `npm run dev:backend:24 real`

## REQUIREMENT

One backend for an AI chat app, from earlier tasks (you may copy your code). Write `createAiBackend({ verifier, llm })` that returns the Express app; data is kept in memory. Every route except `GET /health` needs `Authorization: Bearer <token>` checked with `verifier.verify`, otherwise `401` (BACKEND-007). Another user's conversation is `404` (BACKEND-009). Errors are `{ "error": "<any message>" }`; unknown route `404`; unexpected error `500` `{ "error": "Internal server error" }` (BACKEND-002).

| Endpoint | Rule | Success |
| --- | --- | --- |
| `GET /health` | no auth | `200 { "status": "ok" }` |
| `POST /conversations` | body `{ title }`, 1–100 characters, else `400` | `201 { "id", "title", "createdAt" }` |
| `GET /conversations` | the caller's, oldest first | `200 { "data": [ { "id", "title", "messageCount" } ] }` |
| `GET /conversations/:id/messages` | oldest first | `200 { "data": [ { "role", "content" } ] }` |
| `POST /conversations/:id/messages` | body `{ content }`, 1–4000 characters, else `400` without calling the model. Call the model with `model: MODEL`, `maxTokens: 500`, messages = system prompt + history + new user message. Save both messages. The model fails → `502`, save nothing. | `201 { "reply" }` |

Each example is the next request to the same app, as Ana.

## Example 1

```text
INPUT:  deps = { verifier: "ana-token" → Ana, "bob-token" → Bob, llm: answers ["Try Lisbon.", "In spring."] }
        POST /conversations { "title": "Trip" }
OUTPUT: 201 { "id": "c-1", "title": "Trip", "createdAt": "…" }
```

## Example 2

```text
INPUT:  deps = same app as Example 1
        POST /conversations/c-1/messages { "content": "Where to go?" }
OUTPUT: 201 { "reply": "Try Lisbon." }
```

## Example 3

```text
INPUT:  deps = same app as Example 1
        POST /conversations/c-1/messages { "content": "When?" }
OUTPUT: 201 { "reply": "In spring." }
```

**Explanation:** the model got the system prompt, the first question and answer, and "When?".

## Example 4

```text
INPUT:  deps = same app as Example 1
        GET /conversations/c-1/messages
OUTPUT: 200 { "data": [ { "role": "user", "content": "Where to go?" }, { "role": "assistant", "content": "Try Lisbon." },
                        { "role": "user", "content": "When?" }, { "role": "assistant", "content": "In spring." } ] }
```

## Example 5

```text
INPUT:  deps = same app as Example 1
        GET /conversations
OUTPUT: 200 { "data": [ { "id": "c-1", "title": "Trip", "messageCount": 4 } ] }
```

## Example 6

```text
INPUT:  deps = same app as Example 1
        GET /conversations/c-1/messages   (as Bob)
OUTPUT: 404 { "error": "…" }
```

**Explanation:** c-1 is Ana's, so for Bob it doesn't exist.

## Try it by hand

This is not a second INPUT/OUTPUT. `npm run dev:backend:24` starts your app on `http://localhost:3000`; in `requests.http` click **Send Request** from the first request to the last. Copy the `id` from the first response into `@id`. Your `console.log` prints in the server's terminal.

| Request you send | Response you get |
|---|---|
| `POST /conversations` `{ "title": "Trip" }` | `201`, the new conversation |
| `POST /conversations/<id>/messages` `{ "content": "Where to go?" }` | `201 { "reply": "Try Lisbon." }` |
| `POST /conversations/<id>/messages` `{ "content": "When?" }` | `201 { "reply": "In spring." }` |
| `GET /conversations/<id>/messages` | `200`, 4 messages |
| `GET /conversations` | `200`, `messageCount` is 4 |
| `GET /conversations/<id>/messages` as Bob | `404` |

**With a real model:** add `real` at the end: `npm run dev:backend:24 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The server prints which model answers at the first request; without Ollama it is the fake one.
