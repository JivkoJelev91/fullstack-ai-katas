# An Agent with a Tool

**Task ID:** SDK-003 · **File:** `src/ai-sdk/task3/task3.ts` · **Tests:** `npm run test:sdk:3` · **Try:** F5 or `npm run try:sdk:3`

## REQUIREMENT

Write `askAboutOrder(question, model, findOrder)`. Call `generateText` **once**, with `question` as `prompt`, one tool and `stopWhen: isStepCount(5)`. Return the final text (`result.text`).

The tool is named `getOrder`. Its input is `{ orderId: string }` (a Zod schema) and it returns `findOrder(orderId)`.

When the model asks for the tool, `generateText` itself runs it, sends the result to the model and calls the model again. Your code calls `generateText` once; the model is called at most 5 times in all, because of `isStepCount(5)`.

## INPUT

`question`: what the user asks. `model`: the model; you only pass it to `generateText`. `findOrder(orderId)`: finds an order, returns `{ status }`.

## OUTPUT

The model's final text.

## EXPLANATION

### Example

```text
INPUT:  question = "Where is order A1?"
        findOrder("A1") returns { status: "shipped" }
        the model answers: first a call of getOrder with { "orderId": "A1" }, then "It is shipped."
OUTPUT: "It is shipped."
```

The model is called 2 times. The first time it asks for `getOrder` with `{ "orderId": "A1" }`, so your tool returns `findOrder("A1")` = `{ status: "shipped" }`. The second time it gets that status and writes `"It is shipped."` without asking for a tool, so that is the final text.

## See your logs

Open `task3.ts` and press **F5**. It calls `askAboutOrder` once, with the example above, and shows only your `console.log`.
