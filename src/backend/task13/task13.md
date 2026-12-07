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

**REQUIREMENT:** `answer` gives you the pieces (read them with `for await`). For every piece, send an event with `{ "text": <piece> }`. At the end, close the response. With no pieces, the response is empty, status `200`.

**INPUT:** the pieces `"Hel"` and `"lo"`

**OUTPUT:**

```text
data: {"text":"Hel"}

data: {"text":"lo"}

```

## Try it by hand

Run `npm run dev:backend:13` and wait for `BACKEND-013 running on http://localhost:3000`. A fake model answers `"Hel"`, then `"lo"`, half a second apart. `console.log` prints in the server's terminal, not in the response.

The same request is in `requests.http`:

| INPUT | What happens | OUTPUT |
| --- | --- | --- |
| `POST http://localhost:3000/chat` | two events arrive, half a second apart | `data: {"text":"Hel"}` and `data: {"text":"lo"}`, each followed by an empty line |
