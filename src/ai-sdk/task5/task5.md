# Chat with History

**Task ID:** SDK-005 · **Level:** 1 · **File:** `src/ai-sdk/task5/task5.ts` · **Tests:** `npm run test:sdk:5`

In BASIC-001 you built the messages by hand. With the AI SDK you give `generateText` a `messages` list instead of a `prompt`, and the SDK sends it to any provider in the right form.

Your app keeps the chat in **its own** form (for example in the database): `{ from: "me" | "bot", text }`. The SDK wants `{ role: "user" | "assistant", content }`. So before every call you turn one into the other.

## Explanation

`generateText({ model, instructions, messages })`:

- `instructions` is the system message: it is sent first in every call.
- `messages` is the whole chat so far, the oldest first, and the new question is the last `user` message.

## chat(model, history, question)

**REQUIREMENT:** Call `generateText` once with `instructions: INSTRUCTIONS` (already in the starter) and these `messages`:

1. every turn of `history`, in order: `from: "me"` → `{ role: "user", content: text }`, `from: "bot"` → `{ role: "assistant", content: text }`
2. then `{ role: "user", content: question }`

Return the text the model wrote.

**INPUT:**

```
history:  [ { from: "me",  text: "Do you sell bikes?" },
            { from: "bot", text: "Yes, city and mountain bikes." } ]
question: "How much is a city bike?"
```

**The SDK gets:**

```
instructions: "You are a helpful bike shop assistant."
messages: [ { role: "user",      content: "Do you sell bikes?" },
            { role: "assistant", content: "Yes, city and mountain bikes." },
            { role: "user",      content: "How much is a city bike?" } ]
```

**OUTPUT:** the model's text, for example `"A city bike is 400 euros."`

Empty `history` → only the question is in `messages`.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:sdk:5`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:sdk:5`, your logs are under every test, in the lines that start with `LOG:`.
