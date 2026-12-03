# First Call with the AI SDK

**Task ID:** SDK-001 · **Level:** 1 · **File:** `src/ai-sdk/task1/task1.ts` · **Tests:** `npm run test:sdk:1`

The **AI SDK** (npm package `ai`) is the most used TypeScript library for calling models. The same code works with Anthropic, OpenAI, Google and others: only the `model` changes. The tests pass a fake model, so you don't need an API key.

## ask(question, model)

**REQUIREMENT:** Call `generateText` with the model, `INSTRUCTIONS` as `instructions`, and the question as `prompt`. Return the text and the total number of tokens.

**INPUT:** `"What is RAG?"`, the model answers `"Search, then answer."` and uses 15 tokens

**OUTPUT:**

```
{ text: "Search, then answer.", totalTokens: 15 }
```
