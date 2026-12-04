# Streaming Replies over SSE

**Task ID:** BACKEND-013 · **Level:** 1 · **File:** `src/backend/task13/task13.ts` · **Tests:** `npm run test:backend:13`

The browser shows the answer while the model writes it. The server keeps the response open and sends one small event for every piece. This format is called **SSE**.

## Explanation

Normally a response is sent once. With SSE it stays open, and you send small events while you have something new.

An event is the word `data:`, a space, the JSON, and **two** new lines (`\n\n`).

| What | What it does |
| --- | --- |
| `res.type("text/event-stream")` | tells the browser that events are coming |
| `res.write(text)` | sends a piece and keeps the response open |
| `res.end()` | closes it |

## POST /chat

**REQUIREMENT:** `answer` gives you the pieces. For every piece, send an event with `{ "text": <piece> }`. At the end, close the response.

**INPUT:** the pieces `"Hel"` and `"lo"`

**OUTPUT:**

```text
data: {"text":"Hel"}

data: {"text":"lo"}

```
