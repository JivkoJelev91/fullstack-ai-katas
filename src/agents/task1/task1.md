# Describe a Tool

**Task ID:** AGENT-001 · **File:** `src/agents/task1/task1.ts` · **Tests:** `npm run test:agents:1`

## REQUIREMENT

The model can't see your code; it gets the name, description and input of every tool, the input as JSON Schema. Write `describeTools(tools)`: return `{ name, description, parameters }` for every tool, where `parameters = z.toJSONSchema(tool.schema)`.

## Example 1

```text
INPUT:  tools = [ { name: "getWeather", description: "The weather in a city", schema: z.object({ city: z.string() }) } ]
OUTPUT: [ { name: "getWeather", description: "The weather in a city",
            parameters: { type: "object", properties: { city: { type: "string" } }, … } } ]
```

**Explanation:** `…` is the rest of what `z.toJSONSchema` writes (`required`, `$schema` …).
