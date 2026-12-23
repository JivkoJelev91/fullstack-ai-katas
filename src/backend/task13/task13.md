# Streaming Replies over SSE

**Task ID:** BACKEND-013 · **File:** `src/backend/task13/task13.ts` · **Tests:** `npm run test:backend:13` · **Server:** `npm run dev:backend:13`

## REQUIREMENT

The browser shows the answer while the model writes it (SSE). Write the `POST /chat` route: for every piece of `answer` (read with `for await`), send at once the event `data: ` + the JSON `{"text":<piece>}` + `\n\n` with `res.write`. `res.type(...)` at the start and `res.end()` at the end are in the starter.

## Example 1

```text
INPUT:  answer = "Hel", "lo"
OUTPUT: 200, body:
data: {"text":"Hel"}

data: {"text":"lo"}

```

**Explanation:** two pieces → two events, each ends with an empty line.

## Example 2

```text
INPUT:  answer = 'He said "no"'
OUTPUT: 200, body:
data: {"text":"He said \"no\""}

```

**Explanation:** `JSON.stringify` escapes the quotes.

## Example 3

```text
INPUT:  answer = (no pieces)
OUTPUT: 200, body: ""
```

## Try it by hand

Not part of the task. Run `npm run dev:backend:13` and send the request in `requests.http`: you get `data: {"text":"Hel"}` and half a second later `data: {"text":"lo"}`.
