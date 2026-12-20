# Chat Endpoint

**Task ID:** BACKEND-012 · **File:** `src/backend/task12/task12.ts` · **Tests:** `npm run test:backend:12` · **Try:** F5 or `npm run try:backend:12` · **Server:** `npm run dev:backend:12`

## REQUIREMENT

The model remembers nothing, so it must get the whole chat every time. **Write one line:** add `{ role: "user", content }` at the end of `messages`. The rest is ready in the starter: it asks the model once, adds its answer to `messages` the same way, and returns the answer.

## INPUT

`messages`: the chat so far. `content`: the user's new message. `llm`: the model.

## OUTPUT

The model's answer (a string).

## Example

```text
INPUT:  messages = [ { role: "user", content: "Where should I go?" },
                     { role: "assistant", content: "Lisbon." } ]
        content  = "And in winter?"
OUTPUT: "Tenerife."   (the fake model's answer)
```

The model gets 3 messages: the 2 old ones and "And in winter?". After the call `messages` has 4: plus `{ role: "assistant", content: "Tenerife." }`.

## See your logs

Put `console.log` anywhere in `task12.ts`, then run `npm run try:backend:12` (or open `task12.ts` and press **F5**). It calls `sendMessage` once, with the example above, and shows only your `console.log`.

## Try it by hand

Not part of the task. To solve it you only need F5 and the tests. This part lets you try your function in a real server, so you see how it works in a chat app.

`npm run dev:backend:12`, then in `requests.http` click **Send Request** on the first request, then on the second. The server's fake model answers with how many messages it got: `"I saw 1 message(s)."`, then `"I saw 3 message(s)."`.
