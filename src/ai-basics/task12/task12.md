# Run a Tool

**Task ID:** BASIC-012 · **Level:** 1 · **File:** `src/ai-basics/task12/task12.ts` · **Tests:** `npm run test:basics:12`

A model can't check the weather or read your database. It can only **ask** you to run a function (a tool) and wait for the result. Your code runs it.

## runTool(call, tools)

**REQUIREMENT:** Find the function with the name `call.name`, run it with the arguments, and return a `tool` message. `call.arguments` is always valid JSON text.

| Situation | `content` of the message |
| --- | --- |
| The function works | its result as JSON text (`JSON.stringify`): `{ temperature: 21 }` → `{"temperature":21}`, `"ok"` → `"ok"` with the quotes, `5` → `5`, `false` → `false` |
| There is no such function | `Unknown tool: <name>` |
| The function throws an error | `Error: <the error's message>` |

**INPUT:**

```
call:  { id: "call_1", name: "getWeather", arguments: "{\"city\":\"Sofia\"}" }
tools: { getWeather: a function that returns { temperature: 21 } }
```

**OUTPUT:**

```
{ role: "tool", toolCallId: "call_1", content: "{\"temperature\":21}" }
```

Never throw: the model must see the error text, so it can try something else.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:12`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:12`, your logs are under every test, in the lines that start with `LOG:`.
