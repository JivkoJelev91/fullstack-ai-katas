# An Agent with a Tool

**Task ID:** SDK-003 · **Level:** 1 · **File:** `src/ai-sdk/task3/task3.ts` · **Tests:** `npm run test:sdk:3`

In BASIC-013 you wrote the agent loop yourself. The AI SDK has the loop inside: you give it the tools and say when to stop.

## askAboutOrder(question, model, findOrder)

**REQUIREMENT:** Call `generateText` with the question and one tool named `getOrder`. The tool takes `{ orderId: string }` and returns the result of `findOrder(orderId)`. Allow at most 5 steps. Return the final text.

**Example:** question `"Where is order A1?"`

| Step | The model answers | The SDK does |
| --- | --- | --- |
| 1 | call `getOrder` with `{ "orderId": "A1" }` | runs your tool, sends `{ status: "shipped" }` back |
| 2 | `"It is shipped."` | returns `"It is shipped."` |
