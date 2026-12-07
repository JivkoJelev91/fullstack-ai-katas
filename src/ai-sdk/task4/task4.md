# Stream to the Browser

**Task ID:** SDK-004 · **Level:** 1 · **File:** `src/ai-sdk/task4/task4.ts` · **Tests:** `npm run test:sdk:4`

Users don't want to wait 10 seconds for the whole answer. Send every piece of text to the browser as soon as the model writes it.

## POST /chat

**REQUIREMENT:** Read `prompt` from the body. If it is missing or empty, respond `400` `{ "error": "<any message>" }`. Otherwise call `streamText` and write every piece of text to the response. At the end, close the response.

**INPUT:**

```http
POST /chat
{ "prompt": "Say hello" }
```

**OUTPUT:** the model sends `"Hel"` and `"lo"`

```http
200 OK
Content-Type: text/plain; charset=utf-8

Hello
```

## Try it by hand

Run `npm run dev:sdk:4` and wait for `SDK-004 running on http://localhost:3000`. A fake model (no API key) streams `"Hel"`, then `"lo"`, half a second apart. Send the requests in `requests.http`. `console.log` prints in the server's terminal, not in the response.
