# What the Agent Did

**Task ID:** SDK-006 · **File:** `src/ai-sdk/task6/task6.ts` · **Tests:** `npm run test:sdk:6` · **Try:** F5 or `npm run try:sdk:6` · **Real model:** `npm run try:sdk:6 1 real`

## REQUIREMENT

A real app logs what happened on the way. Write `askWithReport(question, model, findOrder)`: call `generateText` with `question` as `prompt`, the tool `getOrder` (ready in the starter) and `stopWhen: isStepCount(5)`. Return `{ text, steps, toolsUsed, totalTokens }`:

- `text`: the final text (`result.text`).
- `steps`: how many steps there were (`result.steps.length`).
- `toolsUsed`: the `toolName` of every tool call of every step, in order (each step has `step.toolCalls`).
- `totalTokens`: the tokens of all steps (`result.usage.totalTokens` is the sum of all steps; each step's own tokens are in `step.usage`).

- `question`: what the user asks.
- `model`: the model. In the examples a fake one; every answer uses 15 tokens.
- `findOrder`: finds an order; you only pass it to `getOrder`.

## Example 1

```text
INPUT:  question  = "Where is order A1?"
        model     = step 1: asks for getOrder({ "orderId": "A1" }); step 2: writes "It is shipped."
        findOrder = returns { status: "shipped" }
OUTPUT: { text: "It is shipped.", steps: 2, toolsUsed: ["getOrder"], totalTokens: 30 }
```

**Explanation:** 2 steps × 15 tokens = 30.

## Example 2

```text
INPUT:  question  = "Hi"
        model     = step 1: writes "Hello!"
        findOrder = returns { status: "shipped" }
OUTPUT: { text: "Hello!", steps: 1, toolsUsed: [], totalTokens: 15 }
```

## Example 3

```text
INPUT:  question  = "A1 and B2?"
        model     = step 1: asks for getOrder({ "orderId": "A1" })
                    step 2: asks for getOrder({ "orderId": "B2" })
                    step 3: writes "Both are shipped."
        findOrder = returns { status: "shipped" }
OUTPUT: { text: "Both are shipped.", steps: 3, toolsUsed: ["getOrder", "getOrder"], totalTokens: 45 }
```

**Explanation:** the same tool is in `toolsUsed` every time it ran.

## Example 4

```text
INPUT:  question  = "Loop"
        model     = every step: writes "step N" and asks for getOrder({ "orderId": "A1" }) again
        findOrder = returns { status: "shipped" }
OUTPUT: { text: "step 5", steps: 5, toolsUsed: ["getOrder", "getOrder", "getOrder", "getOrder", "getOrder"], totalTokens: 75 }
```

**Explanation:** `isStepCount(5)` stops the model after 5 steps.

## See your logs

Put `console.log` in `task6.ts`, then run `npm run try:sdk:6` (or press **F5** in `task6.ts`): it runs Example 1. Another example: `npm run try:sdk:6 2`.

**With a real model:** add `real` at the end: `npm run try:sdk:6 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
