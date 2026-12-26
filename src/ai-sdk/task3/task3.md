# An Agent with a Tool

**Task ID:** SDK-003 · **File:** `src/ai-sdk/task3/task3.ts` · **Tests:** `npm run test:sdk:3` · **Try:** F5 or `npm run try:sdk:3` · **Real model:** `npm run try:sdk:3 1 real`

## REQUIREMENT

A customer asks "Where is order A1?". The model can't know: the orders are in your database, and the model can't open it or run your code. So you give it a **tool**: something the model can ask for, and your code runs.

Write `askAboutOrder(question, model, findOrder)`. Make the tool, call `generateText` once with `question` as `prompt`, the tool and `stopWhen: isStepCount(5)`, and return the final text (`result.text`).

The tool has three parts, and you write all three:

- `description`: a sentence of yours that says what the tool does. A real model reads it to decide if it needs the tool. The fake model doesn't read it, so any text passes the tests.
- `inputSchema`: what the model must send, as a Zod schema. Here an object with one string: `{ orderId: string }`.
- `execute`: the function that runs when the model asks for the tool. `generateText` calls it, not you. It gets the whole object the model sent and returns what `findOrder` gives for that order.

The tool's name is `getOrder`: this is the name the model asks for. The name is the key in `tools`. With another name the model doesn't find the tool, and `execute` never runs.

Each call of the model is a step. After a tool runs, `generateText` sends its result to the model and calls the model again. `isStepCount(5)` stops after 5 steps, even if the model still asks for the tool.

- `question`: what the user asks.
- `model`: the model; you only pass it to `generateText`. In the examples a fake one, which puts the status from your tool in its answer.
- `findOrder`: ready, it plays the database. It gets an order id (a string) and gives `{ status }`. For an id it doesn't know the status is `"no order <id>"`.

## Example 1

```text
INPUT:  question  = "Where is order A1?"
        model     = step 1: asks for getOrder({ "orderId": "A1" })
                    step 2: writes "It is <status the tool returned>."
        findOrder = "A1" → { status: "shipped" }, "B2" → { status: "lost" }
OUTPUT: "It is shipped."
```

**Explanation:** the model asks for `getOrder` and sends `{ orderId: "A1" }`, so this object is what `execute` gets. `findOrder` finds order `"A1"` and gives `{ status: "shipped" }`. The model gets that back and writes "It is shipped."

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

Put `console.log` in `task3.ts`, then run `npm run try:sdk:3` (or press **F5** in `task3.ts`): it runs Example 1. Another example: `npm run try:sdk:3 2`.

Two places show if everything works in Example 1:

- inside `execute`, log what it gets: `{ orderId: 'A1' }`. No log means the tool was not called: check its name.
- after `generateText`, log `result.text`: `It is shipped.` The text `It is no order [object Object].` means that `findOrder` got an object, not an id.

**With a real model:** add `real` at the end: `npm run try:sdk:3 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
