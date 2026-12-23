# An Agent with a Tool

**Task ID:** SDK-003 · **File:** `src/ai-sdk/task3/task3.ts` · **Tests:** `npm run test:sdk:3` · **Try:** F5 or `npm run try:sdk:3` · **Real model:** `npm run try:sdk:3 1 real`

## REQUIREMENT

Write `askAboutOrder(question, model, findOrder)`. Call `generateText` once, with `question` as `prompt`, one tool and `stopWhen: isStepCount(5)`. Return the final text (`result.text`).

The tool is named `getOrder`. Its input is `{ orderId: string }` (a Zod schema) and it returns `findOrder(orderId)`.

When the model asks for the tool, `generateText` itself runs it, sends the result to the model and calls the model again. Each call of the model is a step. `isStepCount(5)` stops after 5 steps, even if the model still asks for the tool.

- `question`: what the user asks.
- `model`: the model. In the examples a fake one that asks for `getOrder` and then writes what the tool returned.
- `findOrder`: finds an order by its id; it gives `{ status }`. You only pass it to the tool.

## Example 1

```text
INPUT:  question  = "Where is order A1?"
        model     = step 1: asks for getOrder({ "orderId": "A1" })
                    step 2: writes "It is <status the tool returned>."
        findOrder = "A1" → { status: "shipped" }, "B2" → { status: "lost" }
OUTPUT: "It is shipped."
```

**Explanation:** in step 1 your tool runs `findOrder("A1")` and gets `{ status: "shipped" }`. In step 2 the model writes it.

## Example 2

```text
INPUT:  question  = "Where is order B2?"
        model     = step 1: asks for getOrder({ "orderId": "B2" })
                    step 2: writes "It is <status the tool returned>."
        findOrder = same as Example 1
OUTPUT: "It is lost."
```

## Example 3

```text
INPUT:  question  = "Hi"
        model     = step 1: writes "Hello!"
        findOrder = same as Example 1
OUTPUT: "Hello!"
```

**Explanation:** the model doesn't ask for the tool, so there is only one step.

## Example 4

```text
INPUT:  question  = "Loop"
        model     = every step: writes "step N" and asks for getOrder({ "orderId": "A1" }) again
        findOrder = same as Example 1
OUTPUT: "step 5"
```

**Explanation:** the model never stops asking, so `isStepCount(5)` stops it after step 5, and the final text is the text of step 5.

## See your logs

Put `console.log` in `task3.ts` (for example inside the tool's `execute`), then run `npm run try:sdk:3` (or press **F5** in `task3.ts`): it runs Example 1. Another example: `npm run try:sdk:3 2`.

**With a real model:** add `real` at the end: `npm run try:sdk:3 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
