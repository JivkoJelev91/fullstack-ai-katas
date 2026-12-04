# Describe a Tool

**Task ID:** AGENT-001 · **Level:** 1 · **File:** `src/agents/task1/task1.ts` · **Tests:** `npm run test:agents:1`

The model can use a tool only if it knows what the tool does and what it needs.

## Explanation

The model can't see your code. It gets a list with the name, the description and the input of every tool. The input is described with **JSON Schema**, a format that all models understand.

`z.toJSONSchema(schema)` makes it from a Zod schema.

## describeTools(tools)

**REQUIREMENT:** Return `name`, `description` and `parameters` of every tool. `parameters` is the JSON schema of its `schema`.

**INPUT:**

```ts
[ { name: "getWeather", description: "The weather in a city", schema: z.object({ city: z.string() }) } ]
```

**OUTPUT:**

```ts
[ { name: "getWeather", description: "The weather in a city",
    parameters: { type: "object", properties: { city: { type: "string" } }, ... } } ]
```
