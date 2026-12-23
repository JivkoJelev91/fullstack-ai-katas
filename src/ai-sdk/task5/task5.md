# Chat with History

**Task ID:** SDK-005 · **File:** `src/ai-sdk/task5/task5.ts` · **Tests:** `npm run test:sdk:5` · **Try:** F5 or `npm run try:sdk:5` · **Real model:** `npm run try:sdk:5 1 real`

## REQUIREMENT

Your app keeps the chat as `{ from: "me" | "bot", text }`; the AI SDK wants `{ role: "user" | "assistant", content }`. Write `chat(model, history, question)`: call `generateText` once with `instructions: INSTRUCTIONS` (in the starter) and `messages` = every turn of `history` in order (`"me"` → `"user"`, `"bot"` → `"assistant"`), then `{ role: "user", content: question }`. Return the model's text.

- `model`: the model. In the examples a fake one: it answers only when it gets exactly these messages; otherwise it answers `"the model got: [...]"` with the messages it got.
- `history`: the chat so far, oldest first.
- `question`: the new question.

## Example 1

```text
INPUT:  model    = answers "A city bike is 400 euros."
        history  = [ { from: "me",  text: "Do you sell bikes?" },
                     { from: "bot", text: "Yes, city and mountain bikes." } ]
        question = "How much is a city bike?"
OUTPUT: "A city bike is 400 euros."
```

**Explanation:** the model gets: system `INSTRUCTIONS`, user "Do you sell bikes?", assistant "Yes, city and mountain bikes.", user "How much is a city bike?".

## Example 2

```text
INPUT:  model    = answers "Hello!"
        history  = []
        question = "Hi"
OUTPUT: "Hello!"
```

**Explanation:** there is no history, so the model gets only `INSTRUCTIONS` and the question.

## Example 3

```text
INPUT:  model    = answers "You're welcome."
        history  = [ { from: "bot", text: "Welcome to the shop!" } ]
        question = "Thanks"
OUTPUT: "You're welcome."
```

**Explanation:** the bot spoke first, so the first message after `INSTRUCTIONS` is an assistant message.

## See your logs

Put `console.log` in `task5.ts`, then run `npm run try:sdk:5` (or press **F5** in `task5.ts`): it runs Example 1. Another example: `npm run try:sdk:5 2`. If your messages are wrong, the OUTPUT shows what the model got.

**With a real model:** add `real` at the end: `npm run try:sdk:5 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
