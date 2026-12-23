# What the Agent Did

**Task ID:** SDK-006 · **File:** `src/ai-sdk/task6/task6.ts` · **Tests:** `npm run test:sdk:6` · **Try:** F5 or `npm run try:sdk:6` · **Real model:** `npm run try:sdk:6 1 real`

## REQUIREMENT

A real app logs what happened on the way. Write `askWithReport(question, model, findOrder)`: call `generateText` with `question` as `prompt`, the tool `getOrder` (in the starter) and `stopWhen: isStepCount(5)`. Return `{ text, steps, toolsUsed, totalTokens }`: the final text; `result.steps.length`; the `toolName` of every tool call of every step, in order (`step.toolCalls`); `result.totalUsage.totalTokens` (all steps; `result.usage` is only the last).

## Example 1

```text
INPUT:  question  = "Where is order A1?"
        model     = answers [call getOrder({ "orderId": "A1" }), "It is shipped."], every answer uses 15 tokens
        findOrder = returns { status: "shipped" }
OUTPUT: { text: "It is shipped.", steps: 2, toolsUsed: ["getOrder"], totalTokens: 30 }
```

**Explanation:** 2 steps × 15 tokens = 30.

## Example 2

```text
INPUT:  question = "Hi", model = answers "Hello!" at once (15 tokens), findOrder = same as Example 1
OUTPUT: { text: "Hello!", steps: 1, toolsUsed: [], totalTokens: 15 }
```

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:sdk:6` (or open `task6.ts` and press **F5**). It calls `askWithReport` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:sdk:6 2`.

**With a real model:** add `real` at the end: `npm run try:sdk:6 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
