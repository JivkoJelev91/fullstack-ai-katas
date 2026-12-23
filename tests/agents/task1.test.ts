import { describe, expect, it } from "vitest";
import { z } from "zod";
import { describeTools } from "../../src/agents/task1/task1";

// Tests 1-3 are the examples in task1.md, with the same data. Every test checks only what describeTools returns.
// npm run test:agents:1 1 runs only test 1; npm run try:agents:1 1 runs the same call without the tests.

const S = "https://json-schema.org/draft/2020-12/schema";

describe("AGENT-001", () => {
  it("1. Example 1: getWeather", () => {
    expect(describeTools([{ name: "getWeather", description: "The weather in a city", schema: z.object({ city: z.string() }) }])).toEqual([
      {
        name: "getWeather",
        description: "The weather in a city",
        parameters: { $schema: S, type: "object", properties: { city: { type: "string" } }, required: ["city"], additionalProperties: false },
      },
    ]);
  });

  it("2. Example 2: bookTrip and setUrgent", () => {
    const tools = [
      { name: "bookTrip", description: "Books a trip", schema: z.object({ from: z.string(), days: z.number() }) },
      { name: "setUrgent", description: "Marks a ticket urgent", schema: z.object({ urgent: z.boolean() }) },
    ];
    expect(describeTools(tools)).toEqual([
      {
        name: "bookTrip",
        description: "Books a trip",
        parameters: { $schema: S, type: "object", properties: { from: { type: "string" }, days: { type: "number" } }, required: ["from", "days"], additionalProperties: false },
      },
      {
        name: "setUrgent",
        description: "Marks a ticket urgent",
        parameters: { $schema: S, type: "object", properties: { urgent: { type: "boolean" } }, required: ["urgent"], additionalProperties: false },
      },
    ]);
  });

  it("3. Example 3: getTime without input", () => {
    expect(describeTools([{ name: "getTime", description: "The time now", schema: z.object({}) }])).toEqual([
      { name: "getTime", description: "The time now", parameters: { $schema: S, type: "object", properties: {}, additionalProperties: false } },
    ]);
  });
});
