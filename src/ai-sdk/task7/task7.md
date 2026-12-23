# A Cheap Model for Short Questions

**Task ID:** SDK-007 · **File:** `src/ai-sdk/task7/task7.ts` · **Tests:** `npm run test:sdk:7` · **Try:** F5 or `npm run try:sdk:7` · **Real model:** `npm run try:sdk:7 1 real`

## REQUIREMENT

Short questions go to a cheap model, long ones to a big one; the rest of the app asks for a model by your own name. Write two functions:

- `createModels(fast, smart)`: return `customProvider({ languageModels: { fast, smart } })`.
- `answer(provider, question)`: the name is `"smart"` when the question is longer than 100 characters, otherwise `"fast"`. Call `generateText` with `provider.languageModel(name)` and `question` as `prompt`. Return `{ model: name, text }`.

Each example calls `answer(createModels(fast, smart), question)`.

- `fast`, `smart`: the two models. In the examples fake ones, each with its own answer.
- `question`: what the user asks.

## Example 1

```text
INPUT:  fast     = answers "In 2 days."
        smart    = answers "Here is a full answer."
        question = "Where is my order?"   (18 characters)
OUTPUT: { model: "fast", text: "In 2 days." }
```

## Example 2

```text
INPUT:  fast     = answers "In 2 days."
        smart    = answers "Here is a full answer."
        question = "aaa…a"   (exactly 100 characters)
OUTPUT: { model: "fast", text: "In 2 days." }
```

**Explanation:** 100 is not longer than 100.

## Example 3

```text
INPUT:  fast     = answers "In 2 days."
        smart    = answers "Here is a full answer."
        question = "aaa…a"   (101 characters)
OUTPUT: { model: "smart", text: "Here is a full answer." }
```

## See your logs

Put `console.log` in `task7.ts`, then run `npm run try:sdk:7` (or press **F5** in `task7.ts`): it runs Example 1. Another example: `npm run try:sdk:7 2`.

**With a real model:** add `real` at the end: `npm run try:sdk:7 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one. There is one local model, so it plays both `fast` and `smart`.
