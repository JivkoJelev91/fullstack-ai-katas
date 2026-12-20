# First Call with the AI SDK

**Task ID:** SDK-001 · **File:** `src/ai-sdk/task1/task1.ts` · **Tests:** `npm run test:sdk:1` · **Try:** F5 or `npm run try:sdk:1`

## REQUIREMENT

Write `ask(question, model)`. Call `generateText` from the AI SDK (npm package `ai`, the most used TypeScript library for calling models) **once**, with `model`, `INSTRUCTIONS` as `instructions` and `question` as `prompt`. Return the model's text and the total number of tokens it used.

The starter shows the call and where the text (`result.text`) and the tokens (`result.usage.totalTokens`) are.

## INPUT

`question`: what the user asks. `model`: the model; you only pass it to `generateText`.

## OUTPUT

`{ text, totalTokens }`.

## EXPLANATION

### Example

```text
INPUT:  question = "What is RAG?"
        the model answers "Search, then answer." (10 input + 5 output tokens)
OUTPUT: { text: "Search, then answer.", totalTokens: 15 }
```

`text` is what the model wrote. `totalTokens` is input + output: 10 + 5 = 15. The model gets two messages: `INSTRUCTIONS` as the system message and `"What is RAG?"` as the user message.

## See your logs

Open `task1.ts` and press **F5**. It calls `ask` once, with the example above, and shows only your `console.log`.
