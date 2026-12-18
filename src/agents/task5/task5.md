# The Same Call Again

**Task ID:** AGENT-005 · **Level:** 1 · **File:** `src/agents/task5/task5.ts` · **Tests:** `npm run test:agents:5`

A common way an agent goes wrong: it calls the same tool with the same arguments again and again, gets the same result, and burns steps and money until `maxSteps` stops it. A good agent notices the repeat, doesn't run the tool again, and tells the model to use the result it already has.

The agent loop is already written in the starter (`runAgent`). Before it runs a tool call, it asks `isRepeat`. On a repeat it doesn't run the tool and sends the model this tool message instead:

```
{ role: "tool", toolCallId: <the call's id>, isError: true,
  content: "You already called <name> with these arguments. Use the result you have." }
```

You write `isRepeat`.

## Explanation

Two calls are the same when they have the same `name` and the same **arguments**. The arguments are JSON *text*, so the text can differ while the value is the same: `{"city":"Sofia","day":1}` and `{ "day": 1, "city": "Sofia" }` are the same arguments. So compare the values, not the texts.

`canonical(value)` is already in the starter: it turns a value into JSON text with the keys of every object sorted. Two values are the same when their `canonical` texts are the same.

`JSON.parse` throws on text that is not JSON. The model sometimes writes such arguments.

## isRepeat(previous, call)

**REQUIREMENT:** Return `true` if one of the `previous` calls has the same `name` and the same arguments as `call`, otherwise `false`.

- The arguments are the same when their values are the same: the order of the keys and the spaces don't matter.
- If the arguments of a call are not valid JSON, compare that call's raw text instead.
- The `id` doesn't matter: the model gives every call a new id.

**INPUT:**

```
previous: [ { id: "1", name: "getWeather", arguments: '{"city":"Sofia","day":1}' } ]
call:       { id: "2", name: "getWeather", arguments: '{ "day": 1, "city": "Sofia" }' }
```

**OUTPUT:** `true`

| call | OUTPUT | Why |
| --- | --- | --- |
| `getWeather`, `{"city":"Varna","day":1}` | `false` | other arguments |
| `getForecast`, `{"city":"Sofia","day":1}` | `false` | other tool |
| `getWeather`, `{"city":"Sofia","day":1}`, with `previous: []` | `false` | nothing before it |

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:agents:5`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:agents:5`, your logs are under every test, in the lines that start with `LOG:`.
