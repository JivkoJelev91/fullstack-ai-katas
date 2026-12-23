# Capstone 1: Chat API

**Task ID:** BACKEND-024 · **File:** `src/backend/task24/task24.ts` · **Tests:** `npm run test:backend:24` · **Server:** `npm run dev:backend:24` · **Real model:** `npm run dev:backend:24 real`

## REQUIREMENT

This is one backend for an AI chat app, made of things you already wrote (you may copy your code). Write `createAiBackend({ verifier, llm })`: it returns the Express app. Keep the data in memory, inside the function, so that every app has its own.

**Rules for every route**

- Every route except `GET /health` needs the header `Authorization: Bearer <token>`. `await verifier.verify(token)` gives the user, or `null` for a wrong token. No token or a wrong one → `401`.
- A user sees only their own conversations. A conversation of another user, or one that doesn't exist → `404`.
- Every error has the body `{ "error": "<any message>" }`. An unknown route (with a good token) → `404`.
- An error you didn't expect, for example `verify` throws → `500` with exactly `{ "error": "Internal server error" }`.

**The routes**

| Route | What it does | Success |
| --- | --- | --- |
| `GET /health` | nothing to check, no token | `200 { "status": "ok" }` |
| `POST /conversations` | Body `{ title }`: a text of 1 to 100 characters, otherwise `400`. Saves a new conversation. | `201 { "id", "title", "createdAt" }` |
| `GET /conversations` | The user's conversations, the oldest first. `messageCount` is how many messages are saved. | `200 { "data": [ { "id", "title", "messageCount" } ] }` |
| `GET /conversations/:id/messages` | The messages, the oldest first. | `200 { "data": [ { "role", "content" } ] }` |
| `POST /conversations/:id/messages` | Body `{ content }`: a text of 1 to 4000 characters, otherwise `400`. Asks the model and saves two messages: the user's and the answer (role `"assistant"`). | `201 { "reply": "<the answer>" }` |

**The call to the model:** `llm.complete({ model: MODEL, maxTokens: 500, messages })`. `messages` are the system prompt (`SYSTEM_PROMPT`), then all saved messages of the conversation, then the new message of the user. The model throws → `502`, and nothing is saved.

**How to read the examples.** Every example is a new app that gets the requests of INPUT one after another; OUTPUT has the response to each of them: status and body. Ana's token is `ana-token` and Bob's is `bob-token`. For another token `verifier.verify(token)` gives `null`, and for the broken token it throws. You choose the ids, the time and the text of the errors, so in the examples they are written `<id1>` (the first created id), `<time>` and `<any message>`.

`model` is what the fake model answers to which messages. If it gets other messages, another `model` or another `maxTokens`, it answers `the model got: ...`, so you see the mistake in `reply`.

## Example 1

```text
INPUT:  model = answers "Try Lisbon." to [system, user "Where to go?"]
                answers "In spring." to [system, user "Where to go?", assistant "Try Lisbon.", user "When?"]
        1. Ana: POST /conversations { "title": "Trip" }
        2. Ana: POST /conversations/<id1>/messages { "content": "Where to go?" }
        3. Ana: POST /conversations/<id1>/messages { "content": "When?" }
        4. Ana: GET /conversations/<id1>/messages
        5. Ana: GET /conversations
OUTPUT: 1. 201 { "id": "<id1>", "title": "Trip", "createdAt": "<time>" }
        2. 201 { "reply": "Try Lisbon." }
        3. 201 { "reply": "In spring." }
        4. 200 { "data": [
             { "role": "user", "content": "Where to go?" },
             { "role": "assistant", "content": "Try Lisbon." },
             { "role": "user", "content": "When?" },
             { "role": "assistant", "content": "In spring." } ] }
        5. 200 { "data": [{ "id": "<id1>", "title": "Trip", "messageCount": 4 }] }
```

**Explanation:** with the second question the model also gets the first question and its answer, so it knows what "When?" is about.

## Example 2

```text
INPUT:  1. no token:     GET /health
        2. no token:     GET /conversations
        3. wrong token:  POST /conversations { "title": "Trip" }
        4. Ana:          GET /no-such-route
        5. broken token: GET /conversations
        6. Ana:          GET /conversations
OUTPUT: 1. 200 { "status": "ok" }
        2. 401 { "error": "<any message>" }
        3. 401 { "error": "<any message>" }
        4. 404 { "error": "<any message>" }
        5. 500 { "error": "Internal server error" }
        6. 200 { "data": [] }
```

**Explanation:** for the broken token `verify` throws. That is not the user's mistake, so it is `500`, and the message doesn't tell what happened inside.

## Example 3

```text
INPUT:  model = answers "Hello Bob." to [system, user "Hi"]
        1. Ana: POST /conversations { "title": "Trip" }
        2. Ana: POST /conversations { "title": "Work" }
        3. Bob: GET /conversations
        4. Bob: GET /conversations/<id1>/messages
        5. Bob: POST /conversations/<id1>/messages { "content": "Hi" }
        6. Ana: GET /conversations/no-such-id/messages
        7. Ana: GET /conversations
OUTPUT: 1. 201 { "id": "<id1>", "title": "Trip", "createdAt": "<time>" }
        2. 201 { "id": "<id2>", "title": "Work", "createdAt": "<time>" }
        3. 200 { "data": [] }
        4. 404 { "error": "<any message>" }
        5. 404 { "error": "<any message>" }
        6. 404 { "error": "<any message>" }
        7. 200 { "data": [{ "id": "<id1>", "title": "Trip", "messageCount": 0 }, { "id": "<id2>", "title": "Work", "messageCount": 0 }] }
```

**Explanation:** for Bob Ana's conversation looks like one that doesn't exist. His message is not saved in it.

## Example 4

```text
INPUT:  model = answers "Hello." to any request that gets to it
        1. Ana: POST /conversations { "title": "" }
        2. Ana: POST /conversations { "title": "x" × 101 }
        3. Ana: POST /conversations { "name": "Trip" }
        4. Ana: POST /conversations { "title": "x" × 100 }
        5. Ana: POST /conversations/<id1>/messages { "content": "" }
        6. Ana: POST /conversations/<id1>/messages { "content": "x" × 4001 }
        7. Ana: POST /conversations/<id1>/messages { "content": 5 }
        8. Ana: GET /conversations/<id1>/messages
OUTPUT: 1. 400 { "error": "<any message>" }
        2. 400 { "error": "<any message>" }
        3. 400 { "error": "<any message>" }
        4. 201 { "id": "<id1>", "title": "x" × 100, "createdAt": "<time>" }
        5. 400 { "error": "<any message>" }
        6. 400 { "error": "<any message>" }
        7. 400 { "error": "<any message>" }
        8. 200 { "data": [] }
```

**Explanation:** 100 characters are fine, 101 are too many. `5` is a number, not a text. Nothing is saved for a wrong request.

## Example 5

```text
INPUT:  model = throws Error("provider down") for [system, user "Hi"]
                answers "Hello." to [system, user "Hello?"]
        1. Ana: POST /conversations { "title": "Trip" }
        2. Ana: POST /conversations/<id1>/messages { "content": "Hi" }
        3. Ana: GET /conversations/<id1>/messages
        4. Ana: POST /conversations/<id1>/messages { "content": "Hello?" }
        5. Ana: GET /conversations/<id1>/messages
OUTPUT: 1. 201 { "id": "<id1>", "title": "Trip", "createdAt": "<time>" }
        2. 502 { "error": "<any message>" }
        3. 200 { "data": [] }
        4. 201 { "reply": "Hello." }
        5. 200 { "data": [{ "role": "user", "content": "Hello?" }, { "role": "assistant", "content": "Hello." }] }
```

**Explanation:** "Hi" is not saved, because there was no answer. So the next call has only "Hello?".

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
