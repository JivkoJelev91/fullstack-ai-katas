# Streaming Replies over SSE

**Task ID:** BACKEND-013 · **File:** `src/backend/task13/task13.ts` · **Tests:** `npm run test:backend:13` · **Server:** `npm run dev:backend:13`

## REQUIREMENT

Write the `POST /chat` route. The browser should show the answer while the model writes it, so send each piece to the browser as soon as you have it, then close the response (this format is called SSE). One event is `data: `, the JSON `{"text":<piece>}`, and two new lines `\n\n`. `res.type(...)` at the start and `res.end()` at the end are already in the starter; `res.write(...)` sends text and keeps the response open.

## INPUT

`answer`: the model's answer in pieces, read with `for await`.

## OUTPUT

Status `200`, content type `text/event-stream`, and one event per piece.

## EXPLANATION

Each example is a separate call. Your solution must work for all of them.

### Example 1

```text
INPUT:  answer = "Hel", "lo"
OUTPUT: status 200, body:
data: {"text":"Hel"}

data: {"text":"lo"}

```

Two pieces → two events, each sent as soon as its piece came, each ending with an empty line.

### Example 2

```text
INPUT:  answer = 'He said "no"'
OUTPUT: status 200, body:
data: {"text":"He said \"no\""}

```

The piece goes inside JSON, so its quotes are escaped (`JSON.stringify` does that).

### Example 3

```text
INPUT:  no pieces
OUTPUT: status 200, empty body
```

No pieces, no events; the response is still closed.

## Try it by hand

Run `npm run dev:backend:13`. A fake model answers `"Hel"`, then `"lo"`, half a second apart. The request is in `requests.http`.

| Request you send | Response you get |
| --- | --- |
| `POST http://localhost:3000/chat` | `data: {"text":"Hel"}` and, half a second later, `data: {"text":"lo"}`, each followed by an empty line |
