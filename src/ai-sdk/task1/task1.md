# First Call with the AI SDK

**Task ID:** SDK-001 · **File:** `src/ai-sdk/task1/task1.ts` · **Tests:** `npm run test:sdk:1` · **Try:** F5 or `npm run try:sdk:1` · **Real model:** `npm run try:sdk:1 1 real`

## REQUIREMENT

Write `ask(question, model)`. Call `generateText` from the AI SDK (npm package `ai`, the most used TypeScript library for calling models) once, with `model`, `INSTRUCTIONS` as `instructions` and `question` as `prompt`. Return the model's text and the total number of tokens it used.

The starter shows the call and where the text (`result.text`) and the tokens (`result.usage.totalTokens`) are.

- `question`: what the user asks.
- `model`: the model. In the examples a fake one: it answers only when it gets `INSTRUCTIONS` and the question; otherwise it answers `"the model got: ..."` with what it got.

## Example 1

```text
INPUT:  question = "What is RAG?"
        model    = answers "Search, then answer." (10 input + 5 output tokens)
OUTPUT: { text: "Search, then answer.", totalTokens: 15 }
```

**Explanation:** `totalTokens` is input + output: 10 + 5 = 15.

## Example 2

```text
INPUT:  question = "Hi"
        model    = answers "Hello." (8 input + 2 output tokens)
OUTPUT: { text: "Hello.", totalTokens: 10 }
```

## See your logs

Put `console.log` in `task1.ts`, then run `npm run try:sdk:1` (or press **F5** in `task1.ts`): it runs Example 1. Another example: `npm run try:sdk:1 2`.

**With a real model:** add `real` at the end: `npm run try:sdk:1 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
