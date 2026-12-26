# A Cheap Model for Short Questions

**Task ID:** SDK-007 · **File:** `src/ai-sdk/task7/task7.ts` · **Tests:** `npm run test:sdk:7` · **Try:** F5 or `npm run try:sdk:7` · **Real model:** `npm run try:sdk:7 1 real`

## REQUIREMENT

A big model answers better but costs more, and most questions are easy. So short questions go to a cheap model and long ones to the big one.

Write `answer(provider, question)`. It chooses the model by the length of the question:

- longer than 100 characters → `"smart"`, the big model;
- otherwise → `"fast"`, the cheap one.

Ask that model once with `generateText`, with `question` as `prompt`. Return `{ model, text }`: the name you chose and the text of the answer.

- `provider`: holds the two models under your own names. `provider.languageModel("fast")` gives the model with the name `"fast"`, and you pass that model to `generateText`. This way `answer` doesn't know which real model is behind the name, and you can change it in one place.
- `question`: what the user asks.

`createModels(fast, smart)` is ready in the starter: it makes the `provider` with `customProvider` from the AI SDK. The examples call it for you.

## Example 1

```text
INPUT:  provider = "fast"  → a model that answers "In 2 days."
                   "smart" → a model that answers "Here is a full answer."
        question = "Where is my order?"   (18 characters)
OUTPUT: { model: "fast", text: "In 2 days." }
```

**Explanation:** 18 characters is not longer than 100, so the cheap model answers.

## Example 2

```text
INPUT:  provider = same as Example 1
        question = "aaa…a"   (101 characters)
OUTPUT: { model: "smart", text: "Here is a full answer." }
```

**Explanation:** 101 is longer than 100, so the big model answers.

## Example 3

```text
INPUT:  provider = same as Example 1
        question = "aaa…a"   (exactly 100 characters)
OUTPUT: { model: "fast", text: "In 2 days." }
```

**Explanation:** 100 is not longer than 100.

## See your logs

Put `console.log` in `task7.ts`, then run `npm run try:sdk:7` (or press **F5** in `task7.ts`): it runs Example 1. Another example: `npm run try:sdk:7 2`.

**With a real model:** add `real` at the end: `npm run try:sdk:7 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one. There is one local model, so it plays both `fast` and `smart`.
