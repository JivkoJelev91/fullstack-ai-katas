# Capstone 2: Documents and Q&A

**Task ID:** BACKEND-025 · **File:** `src/backend/task25/task25.ts` · **Tests:** `npm run test:backend:25` · **Server:** `npm run dev:backend:25` · **Real model:** `npm run dev:backend:25 real`

## REQUIREMENT

This is the second half of the AI backend: users upload documents and ask questions about them (RAG). It is made of things you already wrote in BACKEND-015 to 018 and BACKEND-024 (you may copy your code). Write `createAiBackend({ verifier, llm, embedder })`: it returns the Express app. Keep the data in memory, inside the function, so that every app has its own.

**Rules for every route**

- Every route except `GET /health` needs the header `Authorization: Bearer <token>`. `await verifier.verify(token)` gives the user, or `null` for a wrong token. No token or a wrong one → `401`.
- A user sees and searches only their own documents. A document of another user, or one that doesn't exist → `404`.
- Every error has the body `{ "error": "<any message>" }`. An unknown route (with a good token) → `404`.

**The routes**

| Route | What it does | Success |
| --- | --- | --- |
| `GET /health` | nothing to check, no token | `200 { "status": "ok" }` |
| `POST /documents` | Body `{ title, content }`: `title` is a text of 1 to 200 characters, `content` a text with at least one chunk, otherwise `400`. Saves the document and its chunks with their vectors. | `201 { "id", "title", "chunkCount" }` |
| `GET /documents` | The user's documents, the oldest first. | `200 { "data": [ { "id", "title", "chunkCount" } ] }` |
| `DELETE /documents/:id` | Deletes the document and its chunks. | `204`, no body |
| `POST /ask` | Body `{ question }`: a text that is not empty, otherwise `400`. Answers from the user's documents, see below. | `200 { "answer", "citations" }` |

**Chunks.** A chunk is one paragraph of `content`: paragraphs are separated by one or more empty lines. Spaces and new lines at both ends of a paragraph are removed, and empty paragraphs are skipped. `await embedder.embed(texts)` gives one vector for every text, in the same order. It throws → `502`, and nothing is saved.

**A question** (`POST /ask`)

1. The user has no chunks → `{ "answer": NO_ANSWER, "citations": [] }`, and the model isn't called.
2. Otherwise take the vector of the question and the 3 chunks of the user closest to it by cosine similarity (BASIC-007), the closest first. If there are fewer than 3, take all.
3. Call `llm.complete({ model: MODEL, maxTokens: 500, messages })`. `messages` are the system prompt (`SYSTEM_PROMPT`) and one user message: the line `Sources:`, one line `[1] <chunk>`, `[2] <chunk>`... for every chunk, an empty line, and `Question: <question>`.
4. `answer` is the text of the model. `citations` has one item `{ "source": 2, "documentId" }` for every `[2]` in the answer: each number once, in the order they first come in the answer. A number without a source is skipped.
5. The embedder or the model throws → `502`.

**The fake embedder of the examples** gives these vectors. For any other text it throws.

| Text | Vector |
| --- | --- |
| Cats purr when happy. | `[0.8, 0.6, 0]` |
| Cats sleep 16 hours a day. | `[1, 0.1, 0]` |
| Dogs need daily walks. | `[0, 1, 0]` |
| Soup is good for cats and dogs. | `[0.5, 0.5, 0.7]` |
| How long do cats sleep? | `[1, 0, 0]` |
| What do dogs need? | `[0, 1, 0]` |

**How to read the examples.** Every example is a new app that gets the requests of INPUT one after another; OUTPUT has the response to each of them: status and body. Ana's token is `ana-token` and Bob's is `bob-token`. For another token `verifier.verify(token)` gives `null`. You choose the ids and the text of the errors, so in the examples they are written `<id1>` (the first created id) and `<any message>`.

`model` is what the fake model answers to which user message (after `SYSTEM_PROMPT`). If it gets something else, it answers `the model got: ...`, so you see the mistake in `answer`.

## Example 1

```text
INPUT:  model = answers "About 16 hours [1]." to
                Sources:
                [1] Cats sleep 16 hours a day.
                [2] Cats purr when happy.

                Question: How long do cats sleep?
        1. Ana: POST /documents { "title": "Cats", "content": "Cats purr when happy.\n\nCats sleep 16 hours a day." }
        2. Ana: POST /ask { "question": "How long do cats sleep?" }
        3. Ana: DELETE /documents/<id1>
        4. Ana: GET /documents
        5. Ana: POST /ask { "question": "How long do cats sleep?" }
OUTPUT: 1. 201 { "id": "<id1>", "title": "Cats", "chunkCount": 2 }
        2. 200 { "answer": "About 16 hours [1].", "citations": [{ "source": 1, "documentId": "<id1>" }] }
        3. 204
        4. 200 { "data": [] }
        5. 200 { "answer": "I could not find this in your documents.", "citations": [] }
```

**Explanation:** the chunk about sleep is closer to the question, so it is source 1. After the delete there are no chunks left, so the answer is `NO_ANSWER`, without the model.

## Example 2

```text
INPUT:  model = answers "They purr [2], sleep [1] and purr again [2]. They eat soup [3]. They fly [7]." to
                Sources:
                [1] Cats sleep 16 hours a day.
                [2] Cats purr when happy.
                [3] Soup is good for cats and dogs.

                Question: How long do cats sleep?
        1. Ana: POST /documents { "title": "Dogs", "content": "\n\n  Dogs need daily walks.  \n\n\n\nSoup is good for cats and dogs." }
        2. Ana: POST /documents { "title": "Cats", "content": "Cats purr when happy.\n\nCats sleep 16 hours a day." }
        3. Ana: GET /documents
        4. Ana: POST /ask { "question": "How long do cats sleep?" }
OUTPUT: 1. 201 { "id": "<id1>", "title": "Dogs", "chunkCount": 2 }
        2. 201 { "id": "<id2>", "title": "Cats", "chunkCount": 2 }
        3. 200 { "data": [{ "id": "<id1>", "title": "Dogs", "chunkCount": 2 }, { "id": "<id2>", "title": "Cats", "chunkCount": 2 }] }
        4. 200 { "answer": "They purr [2], sleep [1] and purr again [2]. They eat soup [3]. They fly [7].", "citations": [{ "source": 2, "documentId": "<id2>" }, { "source": 1, "documentId": "<id2>" }, { "source": 3, "documentId": "<id1>" }] }
```

**Explanation:** there are 4 chunks, and the one about walks is the farthest, so it is not sent. `[2]` comes first in the answer and counts once; there is no source 7.

## Example 3

```text
INPUT:  model = answers "Daily walks [1]." to
                Sources:
                [1] Dogs need daily walks.
                [2] Soup is good for cats and dogs.

                Question: What do dogs need?
        1. Ana: POST /documents { "title": "Cats", "content": "Cats purr when happy.\n\nCats sleep 16 hours a day." }
        2. Bob: GET /documents
        3. Bob: POST /ask { "question": "How long do cats sleep?" }
        4. Bob: DELETE /documents/<id1>
        5. Bob: POST /documents { "title": "Dogs", "content": "\n\n  Dogs need daily walks.  \n\n\n\nSoup is good for cats and dogs." }
        6. Bob: POST /ask { "question": "What do dogs need?" }
        7. Ana: GET /documents
OUTPUT: 1. 201 { "id": "<id1>", "title": "Cats", "chunkCount": 2 }
        2. 200 { "data": [] }
        3. 200 { "answer": "I could not find this in your documents.", "citations": [] }
        4. 404 { "error": "<any message>" }
        5. 201 { "id": "<id2>", "title": "Dogs", "chunkCount": 2 }
        6. 200 { "answer": "Daily walks [1].", "citations": [{ "source": 1, "documentId": "<id2>" }] }
        7. 200 { "data": [{ "id": "<id1>", "title": "Cats", "chunkCount": 2 }] }
```

**Explanation:** Bob's question is answered only from his own two chunks, and he can't delete Ana's document.

## Example 4

```text
INPUT:  1. no token:    GET /health
        2. no token:    GET /documents
        3. wrong token: POST /ask { "question": "How long do cats sleep?" }
        4. Ana:         GET /no-such-route
OUTPUT: 1. 200 { "status": "ok" }
        2. 401 { "error": "<any message>" }
        3. 401 { "error": "<any message>" }
        4. 404 { "error": "<any message>" }
```

**Explanation:** only `/health` works without a token.

## Example 5

```text
INPUT:  1. Ana: POST /documents { "title": "", "content": "Dogs need daily walks." }
        2. Ana: POST /documents { "title": "x" × 201, "content": "Dogs need daily walks." }
        3. Ana: POST /documents { "title": "Empty", "content": "  \n\n  " }
        4. Ana: POST /documents { "title": "Nothing" }
        5. Ana: POST /ask { "question": "" }
        6. Ana: DELETE /documents/no-such-id
        7. Ana: GET /documents
OUTPUT: 1. 400 { "error": "<any message>" }
        2. 400 { "error": "<any message>" }
        3. 400 { "error": "<any message>" }
        4. 400 { "error": "<any message>" }
        5. 400 { "error": "<any message>" }
        6. 404 { "error": "<any message>" }
        7. 200 { "data": [] }
```

**Explanation:** a content with only spaces and empty lines has no chunks. Nothing is saved for a wrong request.

## Example 6

```text
INPUT:  model = throws Error("provider down") every time
        1. Ana: POST /documents { "title": "Birds", "content": "Birds can sing." }
        2. Ana: GET /documents
        3. Ana: POST /documents { "title": "Cats", "content": "Cats purr when happy.\n\nCats sleep 16 hours a day." }
        4. Ana: POST /ask { "question": "Do cats fly?" }
        5. Ana: POST /ask { "question": "How long do cats sleep?" }
OUTPUT: 1. 502 { "error": "<any message>" }
        2. 200 { "data": [] }
        3. 201 { "id": "<id1>", "title": "Cats", "chunkCount": 2 }
        4. 502 { "error": "<any message>" }
        5. 502 { "error": "<any message>" }
```

**Explanation:** the fake embedder has no vector for "Birds can sing." and for "Do cats fly?", so it throws. The last question gets to the model, and the model throws.

## Try it by hand

This is not a second INPUT/OUTPUT. `npm run dev:backend:25` starts your app on `http://localhost:3000`; in `requests.http` click **Send Request** from the first request to the last. Copy the `id` from the first response into `@id`. Your `console.log` prints in the server's terminal.

| Request you send | Response you get |
|---|---|
| `POST /documents` (the cats of Example 1) | `201`, `chunkCount` is 2 |
| `POST /ask` `{ "question": "How long do cats sleep?" }` | `200 { "answer": "About 16 hours [1].", … }` |
| `DELETE /documents/<id>` | `204` |
| the same `POST /ask` again | `200` with `NO_ANSWER` |

**With a real model:** add `real` at the end: `npm run dev:backend:25 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The server prints which model answers at the first request; without Ollama it is the fake one. Only the answers are real: the embedder stays fake and knows only words about cats, dogs and cooking.
