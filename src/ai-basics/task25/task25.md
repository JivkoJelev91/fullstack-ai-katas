# Stop When Nobody Listens

**Task ID:** BASIC-025 · **Level:** 1 · **File:** `src/ai-basics/task25/task25.ts` · **Tests:** `npm run test:basics:25`

You stream the model's answer to the browser piece by piece. When the user closes the tab, nobody reads the answer any more, but the model keeps writing and you keep **paying** for every token. So you must stop reading the stream.

## Explanation

The server tells you that the user left with an `AbortSignal`: `signal.aborted` is `false` while the user is there and becomes `true` when they leave.

When you leave a `for await` loop early (with `break` or `return`), JavaScript **closes** the stream for you. A real model stream stops writing when it is closed. If you only stop sending and keep reading, the model goes on writing.

## relay(pieces, send, signal)

**REQUIREMENT:** Read the pieces one by one and send each one with `send(piece)`.

- Before you send a piece, check `signal.aborted`. If it is `true`, don't send that piece, stop reading (leave the loop, so the stream is closed) and return `"stopped"`.
- If all pieces were sent, return `"done"`.
- If the signal is already aborted at the start, send nothing and return `"stopped"`.

**INPUT:** the pieces `"Hel"`, `"lo"`, `" wor"`, `"ld"`. The user leaves while `"lo"` is being sent.

| Piece | `signal.aborted` | You do |
| --- | --- | --- |
| `"Hel"` | `false` | `send("Hel")` |
| `"lo"` | `false` | `send("lo")`, and the user leaves |
| `" wor"` | `true` | don't send, stop reading |

**OUTPUT:** `"stopped"`. Only `"Hel"` and `"lo"` were sent, and the stream is closed.

The user never leaves → every piece is sent and the result is `"done"`.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:25`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:25`, your logs are under every test, in the lines that start with `LOG:`.
