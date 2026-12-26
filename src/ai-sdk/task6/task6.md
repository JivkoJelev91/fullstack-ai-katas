# What the Agent Did

**Task ID:** SDK-006 · **File:** `src/ai-sdk/task6/task6.ts` · **Tests:** `npm run test:sdk:6` · **Try:** F5 or `npm run try:sdk:6` · **Real model:** `npm run try:sdk:6 1 real`

## REQUIREMENT

When an agent gives a wrong or expensive answer, the final text doesn't say why. So a real app also reports what happened on the way: how many steps, which tools, how many tokens.

Write `askWithReport(question, model, findOrder)`. The call of `generateText` with the tool `getOrder` is ready in the starter, like in SDK-003. From its `result` you make and return `{ text, steps, toolsUsed, totalTokens }`:

- `text`: the final text.
- `steps`: how many steps there were. A step is one call of the model.
- `toolsUsed`: the names of all tools the model asked for, in order. A tool asked for twice is there twice.
- `totalTokens`: the tokens of all steps together.

What you read from `result`:

- `result.text`: the final text.
- `result.steps`: an array with one object for every step. Its `toolCalls` is an array too, because a step can ask for several tools or for none. Each tool call has a `toolName`.
- `result.usage.totalTokens`: already the sum of all steps.

The parameters:

- `question`: what the user asks.
- `model`: the model. In the examples a fake one; every step uses 15 tokens.
- `findOrder`: finds an order; the starter already passes it to the tool.

## Example 1

```text
INPUT:  question  = "Where is order A1?"
        model     = step 1: asks for getOrder({ "orderId": "A1" }); step 2: writes "It is shipped."
        findOrder = returns { status: "shipped" }
OUTPUT: { text: "It is shipped.", steps: 2, toolsUsed: ["getOrder"], totalTokens: 30 }
```

**Explanation:** in step 1 the model asks for `getOrder`, in step 2 it writes the answer. That is 2 steps and one tool. Each step used 15 tokens, so `result.usage.totalTokens` is 30.

## Example 2

```text
INPUT:  question  = "Hi"
        model     = step 1: writes "Hello!"
        findOrder = returns { status: "shipped" }
OUTPUT: { text: "Hello!", steps: 1, toolsUsed: [], totalTokens: 15 }
```

**Explanation:** the model answers at once and asks for no tool, so `toolsUsed` is empty.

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

To see what a step holds, log `result.steps.length` and then `toolCalls` of one step. The whole `result` is long, and most of it you don't need here.

**With a real model:** add `real` at the end: `npm run try:sdk:6 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
