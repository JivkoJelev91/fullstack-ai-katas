# Capstone 2: Documents and Q&A

**Task ID:** BACKEND-025 · **File:** `src/backend/task25/task25.ts` · **Tests:** `npm run test:backend:25` · **Server:** `npm run dev:backend:25` · **Real model:** `npm run dev:backend:25 real`

## REQUIREMENT

The RAG half of the AI backend (BACKEND-015 to 018) behind authentication. Write `createAiBackend({ verifier, llm, embedder })` that returns the Express app; data in memory. Same rules as BACKEND-024: auth on every route except `GET /health` (`401`), other users' documents are `404`, errors are `{ "error": "<any message>" }`, unknown routes `404`.

| Endpoint | Rule | Success |
| --- | --- | --- |
| `GET /health` | no auth | `200 { "status": "ok" }` |
| `POST /documents` | body `{ title, content }`: title 1–200 characters, content a non-empty string, else `400`. Paragraphs = parts separated by blank lines, trimmed, no empty ones; none → `400`. Embed all paragraphs in one `embedder.embed` call; it fails → `502`, store nothing. | `201 { "id", "title", "chunkCount" }` |
| `GET /documents` | the caller's, oldest first | `200 { "data": [ { "id", "title", "chunkCount" } ] }` |
| `DELETE /documents/:id` | delete the document and its chunks | `204`, empty body |
| `POST /ask` | body `{ question }`, non-empty string, else `400`. Embed it (`embedder.embed([question])`), score only the caller's chunks with cosine similarity, keep the best 3. No chunks → `{ "answer": NO_ANSWER, "citations": [] }` without the model. Else call the model (`MODEL`, `maxTokens: 500`) with `SYSTEM_PROMPT` and the user message `"Sources:\n[1] …\n[2] …\n\nQuestion: …"`. Citations = every valid `[n]` once, in order of first use. The model fails → `502`. | `200 { "answer", "citations": [ { "source", "documentId" } ] }` |

Each example is the next request to the same app, as Ana.

## Example 1

```text
INPUT:  deps = { verifier: "ana-token" → Ana, "bob-token" → Bob,
                 llm: answers "About 16 hours [1].",
                 embedder: a fake that counts words about cats, dogs and cooking }
        POST /documents { "title": "Cats", "content": "Cats sleep 16 hours a day.\n\nCats purr when happy." }
OUTPUT: 201 { "id": "d-1", "title": "Cats", "chunkCount": 2 }
```

**Explanation:** the blank line splits the content into 2 paragraphs.

## Example 2

```text
INPUT:  deps = same app as Example 1
        POST /ask { "question": "How long do cats sleep?" }
OUTPUT: 200 { "answer": "About 16 hours [1].", "citations": [ { "source": 1, "documentId": "d-1" } ] }
```

## Example 3

```text
INPUT:  deps = same app as Example 1
        DELETE /documents/d-1
OUTPUT: 204
```

## Example 4

```text
INPUT:  deps = same app as Example 1
        POST /ask { "question": "How long do cats sleep?" }
OUTPUT: 200 { "answer": NO_ANSWER, "citations": [] }
```

**Explanation:** the chunks were deleted with the document, so the model is not called.

## Try it by hand

This is not a second INPUT/OUTPUT. `npm run dev:backend:25` starts your app on `http://localhost:3000`; in `requests.http` click **Send Request** from the first request to the last. Copy the `id` from the first response into `@id`. Your `console.log` prints in the server's terminal.

| Request you send | Response you get |
|---|---|
| `POST /documents` (the cats of Example 1) | `201`, `chunkCount` is 2 |
| `POST /ask` `{ "question": "How long do cats sleep?" }` | `200 { "answer": "About 16 hours [1].", … }` |
| `DELETE /documents/<id>` | `204` |
| the same `POST /ask` again | `200` with `NO_ANSWER` |

**With a real model:** add `real` at the end: `npm run dev:backend:25 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The server prints which model answers at the first request; without Ollama it is the fake one. Only the answers are real: the embedder stays fake and knows only words about cats, dogs and cooking.
