# Stream to the Browser

**Task ID:** SDK-004 · **File:** `src/ai-sdk/task4/task4.ts` · **Tests:** `npm run test:sdk:4` · **Server:** `npm run dev:sdk:4` · **Real model:** `npm run dev:sdk:4 real`

## REQUIREMENT

Write the `POST /chat` route. The browser should show the answer while the model writes it, so send every piece of text as soon as it comes:

- `prompt` in the body is missing or `""` → status `400` and `{ "error": "<any message>" }`.
- Otherwise call `streamText({ model, prompt })` once. Set the content type with `res.type("text/plain")`, send every piece of `result.textStream` with `res.write(piece)`, then `res.end()`.

`res.write` sends one piece and keeps the response open; `res.end()` closes it. A response sent in pieces has the header `Transfer-Encoding: chunked`. The pieces come one by one, so read them with `for await`.

- `model` (given to `createApp`): the model. In the examples a fake one that streams the given pieces when it gets that prompt; for another prompt it streams `"the model got: ..."`.

## Example 1

```text
INPUT:  model = streams "Hel", "lo" for the prompt "Say hello"
        POST /chat  { "prompt": "Say hello" }
OUTPUT: 200, Content-Type: text/plain, Transfer-Encoding: chunked
        body: Hello
```

**Explanation:** `"Hel"` is written as soon as it comes, then `"lo"`. The browser sees `Hel` first and `Hello` at the end.

## Example 2

```text
INPUT:  model = streams "Hi" for the prompt "Hi"
        POST /chat  { "prompt": "" }
OUTPUT: 400  { "error": "prompt is required" }
```

**Explanation:** the prompt is empty, so the model is not called. Any error message is fine.

## Example 3

```text
INPUT:  model = streams "Hi" for the prompt "Hi"
        POST /chat  { }
OUTPUT: 400  { "error": "prompt is required" }
```

**Explanation:** there is no prompt at all.

## Example 4

```text
INPUT:  model = streams "one ", "two" for the prompt "Count to two"
        POST /chat  { "prompt": "Count to two" }
OUTPUT: 200, Content-Type: text/plain, Transfer-Encoding: chunked
        body: one two
```

## Try it by hand

Run `npm run dev:sdk:4` and wait for `SDK-004 running on http://localhost:3000`. The server's fake model (no API key) streams `"Hel"`, then `"lo"`, half a second apart, for any prompt. Send the requests in `requests.http`. Your `console.log` prints in the server's terminal, not in the response. `npm run test:sdk:4 2` runs only test 2 (= Example 2).

**With a real model:** add `real` at the end: `npm run dev:sdk:4 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The server prints which model answers at the first request; without Ollama it is the fake one.
