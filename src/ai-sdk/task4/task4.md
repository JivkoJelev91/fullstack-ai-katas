# Stream to the Browser

**Task ID:** SDK-004 · **File:** `src/ai-sdk/task4/task4.ts` · **Tests:** `npm run test:sdk:4` · **Server:** `npm run dev:sdk:4` · **Real model:** `npm run dev:sdk:4 real`

## REQUIREMENT

A long answer takes seconds. If the server waits for all of it, the user looks at an empty screen. So the server sends every piece of text as soon as the model writes it.

Write the `POST /chat` route:

- `prompt` in the body is missing or `""` → status `400` and `{ "error": "<any message>" }`, and the route ends there. Check this first: after the first piece is sent, the status can't be changed.
- Otherwise send every piece of the model's answer as soon as it comes, and close the response after the last one.

Ready in the starter: the call of `streamText` and the content type `text/plain`. What you use:

- `result.textStream`: the pieces of text. They come one by one, so you read them with `for await`.
- `res.write(text)`: sends some text and keeps the response open.
- `res.end()`: closes the response. Without it the browser waits forever.

A response sent in pieces has the header `Transfer-Encoding: chunked`. Express adds it by itself when you use `res.write`.

- `model` (given to `createApp`): the model; the starter already uses it. In the examples a fake one that streams the given pieces when it gets that prompt; for another prompt it streams `"the model got: ..."`.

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

**Explanation:** the prompt is empty, so there is nothing to ask the model. Any error message is fine.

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
