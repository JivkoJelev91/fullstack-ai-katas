# The Agent Loop

**Task ID:** BASIC-013 · **File:** `src/ai-basics/task13/task13.ts` · **Tests:** `npm run test:basics:13` · **Try:** F5 or `npm run try:basics:13` · **Real model:** `npm run try:basics:13 1 real`

## REQUIREMENT

An agent is a loop. Write `runAgent(question, model, tools, maxSteps)`: start with `{ role: "user", content: question }`, then repeat: call the model with all messages, add its message; if it has no `toolCalls`, return its `content`; otherwise run every tool call and add every result. If the model was called `maxSteps` times and still wants tools, throw an `Error`. `runTool` from BASIC-012 is ready in the starter.

## Example 1

```text
INPUT:  question = "Weather in Sofia?", maxSteps = 5
        tools = { getWeather: returns { city, temperature: 21 } }
        the model answers: call getWeather({ city: "Sofia" }), then "It is 21 degrees."
OUTPUT: "It is 21 degrees."
```

**Explanation:** call 1 gets 1 message and wants a tool; you add the tool result `{"city":"Sofia","temperature":21}`. Call 2 gets 3 messages (question, tool call, result) and answers with text.

## Example 2

```text
INPUT:  question = "Hi", maxSteps = 5, the model answers "Hello!"
OUTPUT: "Hello!"
```

**Explanation:** no tool calls, so the first answer is returned.

## Example 3

```text
INPUT:  question = "Sofia and Varna?", maxSteps = 5
        the model answers: call getWeather(Sofia), call getWeather(Varna), "Both are warm."
OUTPUT: "Both are warm."
```

**Explanation:** two tool steps: the model gets 1, then 3, then 5 messages.

## Example 4

```text
INPUT:  question = "Weather in Sofia?", maxSteps = 3, the model always calls getWeather(Sofia)
OUTPUT: throws an Error
```

**Explanation:** after 3 calls it still wants tools.

## See your logs

Put `console.log` anywhere in `task13.ts`, then run `npm run try:basics:13` (or open `task13.ts` and press **F5**). It calls `runAgent` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:13 2`.

**With a real model:** add `real` at the end: `npm run try:basics:13 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
