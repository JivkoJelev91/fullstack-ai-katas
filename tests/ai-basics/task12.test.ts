import { describe, expect, it } from "vitest";
import { runTool } from "../../src/ai-basics/task12/task12";
import { call } from "../support/mock-tool-model";

// Tests 1-5 are the examples in task12.md, with the same data. Every test checks only what runTool returns.
// npm run test:basics:12 1 runs only test 1; npm run try:basics:12 1 runs the same call without the tests.

const tools = {
  getWeather: async ({ city }: { city: string }) => {
    if (city !== "Sofia") throw new Error(`No data for ${city}`);
    return { temperature: 21 };
  },
};

describe("BASIC-012", () => {
  it("1. Example 1: getWeather({ city: Sofia })", async () => {
    expect(await runTool(call("call_1", "getWeather", { city: "Sofia" }), tools)).toEqual({ role: "tool", toolCallId: "call_1", content: '{"temperature":21}' });
  });

  it("2. Example 2: getStock, which is not in tools", async () => {
    expect(await runTool(call("call_2", "getStock", {}), tools)).toEqual({ role: "tool", toolCallId: "call_2", content: "Unknown tool: getStock" });
  });

  it("3. Example 3: getWeather({ city: Mars }) throws", async () => {
    expect(await runTool(call("call_3", "getWeather", { city: "Mars" }), tools)).toEqual({ role: "tool", toolCallId: "call_3", content: "Error: No data for Mars" });
  });

  it("4. Example 4: getStatus returns a text", async () => {
    expect(await runTool(call("call_4", "getStatus", {}), { getStatus: async () => "ok" })).toEqual({ role: "tool", toolCallId: "call_4", content: '"ok"' });
  });

  it("5. Example 5: getTags({ post: 7 }) returns a list", async () => {
    const getTags = async ({ post }: { post: number }) => (post === 7 ? ["ai", "ts"] : []);
    expect(await runTool(call("call_5", "getTags", { post: 7 }), { getTags })).toEqual({ role: "tool", toolCallId: "call_5", content: '["ai","ts"]' });
  });
});
