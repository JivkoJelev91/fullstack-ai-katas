# A Cheap Model for Short Questions

**Task ID:** SDK-007 · **Level:** 1 · **File:** `src/ai-sdk/task7/task7.ts` · **Tests:** `npm run test:sdk:7`

Most questions in a support chat are short ("Where is my order?") and a small, cheap model answers them well. Only long questions need the big, expensive model. So an app often has **two models** and picks one for every question.

The rest of the code should not know which provider or which model version is behind them. It asks for a model by **your own name**, `"fast"` or `"smart"`, and only one place in the app says which real model each name is. Changing a model later is then one line. For example, `"fast"` can be `claude-haiku-5-5` and `"smart"` can be `claude-opus-5-5`. When a new version comes out, you change only that one place.

## Explanation

`customProvider({ languageModels: { name: model, ... } })` from `ai` makes a provider with your names. `provider.languageModel("fast")` gives the model with that name. A name that is not there throws an error.

## createModels(fast, smart)

**REQUIREMENT:** Return a provider made with `customProvider` that has two language models: `"fast"` is `fast` and `"smart"` is `smart`.

## answer(provider, question)

**REQUIREMENT:** Pick the name: `"smart"` when the question is **longer than 100 characters**, otherwise `"fast"`. Call `generateText` with `provider.languageModel(name)` and the question as `prompt`. Return `{ model: name, text }`.

**INPUT:** the fast model answers `"In 2 days."`, the smart model answers `"Here is a full answer."`

| question | OUTPUT |
| --- | --- |
| `"Where is my order?"` (18 characters) | `{ model: "fast", text: "In 2 days." }` |
| a question of exactly 100 characters | `{ model: "fast", text: "In 2 days." }` |
| a question of 101 characters | `{ model: "smart", text: "Here is a full answer." }` |

Only the picked model is called.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:sdk:7`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:sdk:7`, your logs are under every test, in the lines that start with `LOG:`.
