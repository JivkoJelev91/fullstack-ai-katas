# The Same Call Again

**Task ID:** AGENT-005 · **File:** `src/agents/task5/task5.ts` · **Tests:** `npm run test:agents:5` · **Try:** F5 or `npm run try:agents:5`

## REQUIREMENT

An agent that calls the same tool with the same arguments again burns steps; the loop in the starter (`runAgent`) asks `isRepeat` before every tool call. Write `isRepeat(previous, call)`: `true` if one of `previous` has the same `name` and the same argument values (key order and spaces don't matter: compare `canonical(JSON.parse(arguments))`, `canonical` is in the starter). Arguments that are not valid JSON → compare the raw text. The `id` doesn't matter.

## Example 1

```text
INPUT:  previous = [ { id: "1", name: "getWeather", arguments: '{"city":"Sofia","day":1}' } ]
        call     = { id: "2", name: "getWeather", arguments: '{ "day": 1, "city": "Sofia" }' }
OUTPUT: true
```

**Explanation:** another text, but the same values.

## Example 2

```text
INPUT:  previous = same as Example 1, call = { id: "2", name: "getWeather", arguments: '{"city":"Varna","day":1}' }
OUTPUT: false
```

## Example 3

```text
INPUT:  previous = same as Example 1, call = { id: "2", name: "getForecast", arguments: '{"city":"Sofia","day":1}' }
OUTPUT: false
```

**Explanation:** another tool.

## Example 4

```text
INPUT:  previous = [], call = { id: "2", name: "getWeather", arguments: '{"city":"Sofia","day":1}' }
OUTPUT: false
```

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:agents:5` (or open `task5.ts` and press **F5**). It calls `isRepeat` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:agents:5 2`.
