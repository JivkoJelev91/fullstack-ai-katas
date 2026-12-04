# The Agent Loop

**Task ID:** BASIC-013 · **Level:** 1 · **File:** `src/ai-basics/task13/task13.ts` · **Tests:** `npm run test:basics:13`

An agent is a loop: ask the model, run the tools it wants, send the results back, and repeat until the model answers without tools. `runTool` from BASIC-012 is already written for you.

## runAgent(question, model, tools, maxSteps)

**REQUIREMENT:** Start with one message: `{ role: "user", content: question }`. Then repeat:

1. Call the model with all messages so far.
2. Add the model's message to the messages.
3. If it has no `toolCalls`, return its `content`.
4. Otherwise run every tool call and add every result to the messages.

If the model was called `maxSteps` times and still wants tools, throw an `Error` (any message).

**Example:** question `"Weather in Sofia?"`

| Step | The model answers | You do |
| --- | --- | --- |
| 1 | call `getWeather` with `{ "city": "Sofia" }` | run it, add `{"city":"Sofia","temperature":21}` |
| 2 | `"It is 21 degrees."` | return `"It is 21 degrees."` |
