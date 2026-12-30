# The Same Call Again

**Task ID:** AGENT-005 · **File:** `src/agents/task5/task5.ts` · **Tests:** `npm run test:agents:5` · **Try:** F5 or `npm run try:agents:5`

## REQUIREMENT

An agent that calls the same tool with the same arguments again burns steps and money. The agent loop in the starter (`runAgent`, ready) asks `isRepeat` before every tool call, and on `true` tells the model to use the result it has. Write `isRepeat(previous, call)`: `true` if one of the calls in `previous` has the same `name` and the same argument values as `call`.

- `arguments` is JSON text. The same values can be written differently (other key order, spaces), so compare `canonical(JSON.parse(arguments))`. `canonical` is ready in the starter: it writes a value as JSON text with the keys of every object sorted, also inside nested objects. A list keeps its order: `[1, 2]` is not `[2, 1]`.
- `1` and `"1"` are different values.
- `arguments` is not valid JSON (`JSON.parse` throws) → compare the raw text.
- The `id` doesn't matter: every call gets a new one.

## Example 1

```text
INPUT:  previous = [ { id: "1", name: "getWeather", arguments: '{"city":"Sofia","day":1}' } ]
        call     = { id: "2", name: "getWeather", arguments: '{ "day": 1, "city": "Sofia" }' }
OUTPUT: true
```

**Explanation:** another text, but `canonical` gives `{"city":"Sofia","day":1}` for both.

## Example 2

```text
INPUT:  previous = [ { id: "1", name: "getWeather", arguments: '{"city":"Sofia","day":1}' } ]
        call     = { id: "2", name: "getWeather", arguments: '{"city":"Varna","day":1}' }
OUTPUT: false
```

**Explanation:** another city.

## Example 3

```text
INPUT:  previous = [ { id: "1", name: "getWeather", arguments: '{"city":"Sofia","day":1}' } ]
        call     = { id: "2", name: "getForecast", arguments: '{"city":"Sofia","day":1}' }
OUTPUT: false
```

**Explanation:** the same arguments, but another tool.

## Example 4

```text
INPUT:  previous = [ { id: "1", name: "getWeather", arguments: '{"city":"Sofia","day":1}' } ]
        call     = { id: "2", name: "getWeather", arguments: '{"city":"Sofia","day":"1"}' }
OUTPUT: false
```

**Explanation:** `"1"` is a text and `1` is a number.

## Example 5

```text
INPUT:  previous = [ { id: "1", name: "find", arguments: '{"where":{"a":1,"b":2}}' } ]
        call     = { id: "2", name: "find", arguments: '{"where":{"b":2,"a":1}}' }
OUTPUT: true
```

**Explanation:** `canonical` sorts the keys inside `where` too.

## Example 6

```text
INPUT:  previous = [ { id: "1", name: "getWeather", arguments: "{city: Sofia" } ]
        call     = { id: "2", name: "getWeather", arguments: "{city: Sofia" }
OUTPUT: true
```

**Explanation:** `{city: Sofia` is not valid JSON, so the raw texts are compared, and they are the same.

## Example 7

```text
INPUT:  previous = [ { id: "1", name: "find", arguments: '{"where":{"a":1,"b":2}}' } ]
        call     = { id: "2", name: "find", arguments: '{"where":{"b":3,"a":1}}' }
OUTPUT: false
```

**Explanation:** inside `where`, `b` is 3 now, not 2, so the values are different.

## Example 8

```text
INPUT:  previous = [ { id: "1", name: "sum", arguments: '{"numbers":[1,2]}' } ]
        call     = { id: "2", name: "sum", arguments: '{"numbers":[2,1]}' }
OUTPUT: false
```

**Explanation:** in a list the order matters, so `[1, 2]` and `[2, 1]` are different values.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:agents:5` (or open `task5.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:agents:5 2`.
