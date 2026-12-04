import { describe, expect, it } from "vitest";
import { z } from "zod";
import { describeTools } from "../../src/agents/task1/task1";

describe("AGENT-001", () => {
  it("describes the tool with a JSON schema", () => {
    const schema = z.object({ city: z.string() });
    expect(describeTools([{ name: "getWeather", description: "The weather in a city", schema }])).toEqual([
      { name: "getWeather", description: "The weather in a city", parameters: z.toJSONSchema(schema) },
    ]);
  });

  it("returns [] for no tools", () => {
    expect(describeTools([])).toEqual([]);
  });

  it("keeps the order of the tools", () => {
    const tools = ["a", "b", "c"].map((name) => ({ name, description: "Tool " + name, schema: z.object({}) }));
    expect(describeTools(tools).map((tool) => tool.name + ": " + tool.description)).toEqual(["a: Tool a", "b: Tool b", "c: Tool c"]);
  });

  it.each([
    ["a number", z.object({ age: z.number() }), { age: { type: "number" } }],
    ["two fields", z.object({ from: z.string(), days: z.number() }), { from: { type: "string" }, days: { type: "number" } }],
    ["true or false", z.object({ urgent: z.boolean() }), { urgent: { type: "boolean" } }],
  ])("describes %s", (_name, schema, properties) => {
    expect(describeTools([{ name: "t", description: "d", schema }])[0]!.parameters).toMatchObject({ type: "object", properties });
  });
});
