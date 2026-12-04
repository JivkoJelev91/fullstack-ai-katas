import { describe, expect, it } from "vitest";
import { runTool } from "../../src/ai-basics/task12/task12";
import { call } from "../support/mock-tool-model";

const tools = {
  getWeather: async ({ city }: { city: string }) => {
    if (city !== "Sofia") throw new Error(`No data for ${city}`);
    return { temperature: 21 };
  },
};

describe("BASIC-012", () => {
  it("runs the tool with its arguments and returns the result", async () => {
    expect(await runTool(call("call_1", "getWeather", { city: "Sofia" }), tools)).toEqual({
      role: "tool",
      toolCallId: "call_1",
      content: '{"temperature":21}',
    });
  });

  it("returns a message for an unknown tool", async () => {
    expect(await runTool(call("call_2", "getStock", {}), tools)).toEqual({
      role: "tool",
      toolCallId: "call_2",
      content: "Unknown tool: getStock",
    });
  });

  it("returns a message when the tool throws", async () => {
    expect(await runTool(call("call_3", "getWeather", { city: "Mars" }), tools)).toEqual({
      role: "tool",
      toolCallId: "call_3",
      content: "Error: No data for Mars",
    });
  });

  it.each([
    ["a text", "ok", '"ok"'],
    ["a number", 5, "5"],
    ["a list", ["a", "b"], '["a","b"]'],
    ["false", false, "false"],
  ])("a tool can return %s", async (_name, result, content) => {
    expect(await runTool(call("id", "myTool", {}), { myTool: async () => result })).toEqual({ role: "tool", toolCallId: "id", content });
  });
});
