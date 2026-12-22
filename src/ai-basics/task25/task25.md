# Stop When Nobody Listens

**Task ID:** BASIC-025 · **File:** `src/ai-basics/task25/task25.ts` · **Tests:** `npm run test:basics:25` · **Try:** F5 or `npm run try:basics:25` · **Server:** `npm run dev:basics:25`

## REQUIREMENT

The `POST /chat` route sends the model's answer to the browser piece by piece, as in BACKEND-013. When the user closes the tab, the model keeps writing and you keep paying for every piece, so stop reading. For every piece of `answer` (read with `for await`), before you send it, check `user.signal.aborted`: `false` → `send(piece)`; `true` → don't send it and leave the loop with `break` (that closes the model's stream, so the model stops writing).

## What you get

Already in the starter, inside the route:

- `answer`: the model's answer, coming piece by piece. You read it with `for await`.
- `send(piece)`: sends one piece to the browser as an SSE event (BACKEND-013). You only call it.
- `user.signal.aborted`: `false` while the browser is connected, `true` from the moment it closes the connection (the starter connects `res.on("close")` to `user.abort()`). You only read it.

## Example 1

```text
INPUT:  answer = "Hel", "lo", " wor", "ld"
        the browser closes the connection after the 2nd event
OUTPUT: 200, body:
data: {"text":"Hel"}

data: {"text":"lo"}

```

**Explanation:** for `"Hel"` and `"lo"` `user.signal.aborted` is `false`, so they are sent. Then the browser leaves, so for `" wor"` it is `true`: you leave the loop, `" wor"` is not sent, the model's stream is closed and `"ld"` is never read.

## Example 2

```text
INPUT:  answer = "Yes", ", ", "sure"
        the browser stays to the end
OUTPUT: 200, body:
data: {"text":"Yes"}

data: {"text":", "}

data: {"text":"sure"}

```

**Explanation:** `user.signal.aborted` is `false` every time, so every piece is sent.

## Example 3

```text
INPUT:  answer = "Ok", "!", " Bye"
        the browser closes the connection after the 1st event
OUTPUT: 200, body:
data: {"text":"Ok"}

```

**Explanation:** after `"Ok"` the browser leaves, so for `"!"` `user.signal.aborted` is already `true`.

## See your logs

Put `console.log` anywhere in `task25.ts` (for example `console.log(piece, user.signal.aborted)` in the loop), then run `npm run try:basics:25` (or open `task25.ts` and press **F5**). It sends one request to your route with Example 1 and shows your `console.log`, what the model writes, what the browser gets and when it leaves. For another example, add its number: `npm run try:basics:25 2`. The tests send one request per test.

## Try it by hand

A real server and a real client, in two terminals:

1. Terminal 1: `npm run dev:basics:25`. Only your `console.log` appears here (for example `console.log(piece, user.signal.aborted)` in the loop).
2. Terminal 2, one command per example. The client plays the browser: it prints every event it gets and closes the connection where the example says.

| Command (terminal 2) | The client shows |
|---|---|
| `npm run client:basics:25 1` | `data: {"text":"Hel"}`, `data: {"text":"lo"}`, `(the browser closes the connection)` |
| `npm run client:basics:25 2` | `data: {"text":"Yes"}`, `data: {"text":", "}`, `data: {"text":"sure"}`, `(the response is done)` |
| `npm run client:basics:25 3` | `data: {"text":"Ok"}`, `(the browser closes the connection)` |
