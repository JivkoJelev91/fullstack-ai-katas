# Stream to the Browser

**Task ID:** SDK-004 · **File:** `src/ai-sdk/task4/task4.ts` · **Tests:** `npm run test:sdk:4` · **Server:** `npm run dev:sdk:4`

## REQUIREMENT

Write the `POST /chat` route. The browser should show the answer while the model writes it, so send every piece of text as soon as it comes:

- `prompt` in the body is missing or `""` → status `400` and `{ "error": "<any message>" }`. The model is not called.
- Otherwise call `streamText({ model, prompt })` once. Set the content type with `res.type("text/plain")`, send every piece of `result.textStream` with `res.write(piece)`, then `res.end()`.

`res.write` sends one piece and keeps the response open; `res.end()` closes it. The pieces come one by one, so read them with `for await`.

## INPUT

The request body `{ "prompt": "..." }`. `model` is given to `createApp`; you only pass it to `streamText`.

## OUTPUT

Status `200`, content type `text/plain`, and the whole text, sent in pieces.

## EXPLANATION

Each example is one request.

### Example 1

```text
INPUT:  POST /chat  { "prompt": "Say hello" }
        the model sends "Hel", then "lo"
OUTPUT: 200, Content-Type: text/plain
        Hello
```

`"Hel"` is written as soon as it comes, then `"lo"`. The browser sees `Hel` first and `Hello` at the end.

### Example 2

```text
INPUT:  POST /chat  { "prompt": "" }
OUTPUT: 400  { "error": "prompt is required" }
```

The prompt is empty, so the model is not called.

## Try it by hand

Run `npm run dev:sdk:4` and wait for `SDK-004 running on http://localhost:3000`. A fake model (no API key) streams `"Hel"`, then `"lo"`, half a second apart. Send the requests in `requests.http`. Your `console.log` prints in the server's terminal, not in the response.
