# Stream to the Browser

**Task ID:** SDK-004 · **File:** `src/ai-sdk/task4/task4.ts` · **Tests:** `npm run test:sdk:4` · **Server:** `npm run dev:sdk:4` · **Real model:** `npm run dev:sdk:4 real`

## REQUIREMENT

Write the `POST /chat` route. The browser should show the answer while the model writes it, so send every piece of text as soon as it comes:

- `prompt` in the body is missing or `""` → status `400` and `{ "error": "<any message>" }`. The model is not called.
- Otherwise call `streamText({ model, prompt })` once. Set the content type with `res.type("text/plain")`, send every piece of `result.textStream` with `res.write(piece)`, then `res.end()`.

`res.write` sends one piece and keeps the response open; `res.end()` closes it. The pieces come one by one, so read them with `for await`.

## Example 1

```text
INPUT:  model = sends the pieces ["Hel", "lo"]
        POST /chat  { "prompt": "Say hello" }
OUTPUT: 200, Content-Type: text/plain
        Hello
```

**Explanation:** `"Hel"` is written as soon as it comes, then `"lo"`. The browser sees `Hel` first and `Hello` at the end.

## Example 2

```text
INPUT:  model = same as Example 1
        POST /chat  { "prompt": "" }
OUTPUT: 400  { "error": "prompt is required" }
```

**Explanation:** the prompt is empty, so the model is not called.

## Try it by hand

Run `npm run dev:sdk:4` and wait for `SDK-004 running on http://localhost:3000`. A fake model (no API key) streams `"Hel"`, then `"lo"`, half a second apart. Send the requests in `requests.http`. Your `console.log` prints in the server's terminal, not in the response.

**With a real model:** add `real` at the end: `npm run dev:sdk:4 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The server prints which model answers at the first request; without Ollama it is the fake one.
