# Describe a Tool

**Task ID:** AGENT-001 · **File:** `src/agents/task1/task1.ts` · **Tests:** `npm run test:agents:1` · **Try:** F5 or `npm run try:agents:1`

## REQUIREMENT

The model can't see your code. To use a tool, it gets the tool's name, its description and what input it takes, written as JSON Schema (a standard JSON format that describes data). Write `describeTools(tools)`: return `{ name, description, parameters }` for every tool, in the order of `tools`.

- `name` and `description` are the tool's own.
- `parameters` is `z.toJSONSchema(tool.schema)`: zod turns its schema into JSON Schema for you.

zod always adds the line `$schema`: it says which version of JSON Schema this is.

## Example 1

```text
INPUT:  tools = [ { name: "getWeather", description: "The weather in a city", schema: z.object({ city: z.string() }) } ]
OUTPUT: [ { name: "getWeather", description: "The weather in a city",
            parameters: { $schema: "https://json-schema.org/draft/2020-12/schema", type: "object", properties: { city: { type: "string" } },
                          required: ["city"], additionalProperties: false } } ]
```

**Explanation:** `city: z.string()` becomes `city: { type: "string" }`, and it is `required` because it is not optional.

## Example 2

```text
INPUT:  tools = [ { name: "bookTrip", description: "Books a trip", schema: z.object({ from: z.string(), days: z.number() }) },
                  { name: "setUrgent", description: "Marks a ticket urgent", schema: z.object({ urgent: z.boolean() }) } ]
OUTPUT: [ { name: "bookTrip", description: "Books a trip",
            parameters: { $schema: "https://json-schema.org/draft/2020-12/schema", type: "object", properties: { from: { type: "string" }, days: { type: "number" } },
                          required: ["from", "days"], additionalProperties: false } },
          { name: "setUrgent", description: "Marks a ticket urgent",
            parameters: { $schema: "https://json-schema.org/draft/2020-12/schema", type: "object", properties: { urgent: { type: "boolean" } },
                          required: ["urgent"], additionalProperties: false } } ]
```

**Explanation:** two tools, so two descriptions, in the same order.

## Example 3

```text
INPUT:  tools = [ { name: "getTime", description: "The time now", schema: z.object({}) } ]
OUTPUT: [ { name: "getTime", description: "The time now",
            parameters: { $schema: "https://json-schema.org/draft/2020-12/schema", type: "object", properties: {}, additionalProperties: false } } ]
```

**Explanation:** a tool without input still has an object schema, with no properties.

## See your logs

Put `console.log` anywhere in `task1.ts`, then run `npm run try:agents:1` (or open `task1.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:agents:1 2`.
