# The Agent Loop

**Task ID:** BASIC-013 · **File:** `src/ai-basics/task13/task13.ts` · **Tests:** `npm run test:basics:13` · **Try:** F5 or `npm run try:basics:13` · **Real model:** `npm run try:basics:13 1 real`

## REQUIREMENT

An agent is a loop. Write `runAgent(question, model, tools, maxSteps)`: start with `{ role: "user", content: question }`, then repeat: call the model with all messages, add its message; if it has no `toolCalls`, return its `content`; otherwise run every tool call and add every result. If the model was called `maxSteps` times and still wants tools, throw `Error("Too many steps")`. `runTool(call, tools)` is ready in the starter: it runs one tool call and returns the message with its result, to add to the messages.

In the examples there is one tool: `getWeather({ city })` gives `{ city, temperature: 21 }`. If the model gets wrong messages, it answers `"the model got: <the messages>"`, so you see the mistake in OUTPUT.

## Example 1

```text
THE MODEL answers, call by call:
  1. call getWeather({ city: "Sofia" })
  2. "It is 21 degrees."

INPUT:  question = "Weather in Sofia?", maxSteps = 5
OUTPUT: "It is 21 degrees."
```

**Explanation:** call 1 gets 1 message and wants a tool; you add the tool result `{"city":"Sofia","temperature":21}`. Call 2 gets 3 messages (question, tool call, result) and answers with text.

## Example 2

```text
THE MODEL answers, call by call:
  1. "Hello!"

INPUT:  question = "Hi", maxSteps = 5
OUTPUT: "Hello!"
```

**Explanation:** no tool calls, so the first answer is returned.

## Example 3

```text
THE MODEL answers, call by call:
  1. call getWeather({ city: "Sofia" })
  2. call getWeather({ city: "Varna" })
  3. "Both are warm."

INPUT:  question = "Sofia and Varna?", maxSteps = 5
OUTPUT: "Both are warm."
```

**Explanation:** two tool steps: the model gets 1, then 3, then 5 messages.

## Example 4

```text
THE MODEL answers, call by call:
  1. call getWeather({ city: "Sofia" })
  2. call getWeather({ city: "Sofia" })
  3. call getWeather({ city: "Sofia" })
  4. "It is 21 degrees."

INPUT:  question = "Weather in Sofia?", maxSteps = 3
OUTPUT: throws Error("Too many steps")
```

**Explanation:** after 3 calls it still wants tools, so the 4th answer is never asked for.

## Example 5

```text
THE MODEL answers, call by call:
  1. call getWeather({ city: "Sofia" })
  2. call getWeather({ city: "Sofia" })
  3. "It is 21 degrees."

INPUT:  question = "Weather in Sofia?", maxSteps = 3
OUTPUT: "It is 21 degrees."
```

**Explanation:** call 3 is the last one allowed, and it answers with text.

## Example 6

```text
THE MODEL answers, call by call:
  1. call getWeather({ city: "Sofia" }) and getWeather({ city: "Varna" }), in one message
  2. "Done"

INPUT:  question = "Weather?", maxSteps = 5
OUTPUT: "Done"
```

**Explanation:** one message can ask for several tools. You run both and add both results, so call 2 gets 4 messages: question, the message with 2 tool calls, result of Sofia, result of Varna.

## See your logs

Put `console.log` anywhere in `task13.ts`, then run `npm run try:basics:13` (or open `task13.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:basics:13 2`.

**With a real model:** add `real` at the end: `npm run try:basics:13 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
