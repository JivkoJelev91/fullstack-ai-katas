import { describe, expect, it } from "vitest";
import { toolMessage } from "../../src/agents/task6/task6";

describe("AGENT-006", () => {
  it("cuts a long text and says how much is left out", () => {
    expect(toolMessage("call_7", "Order A1: shipped. Order B2: waiting. Order C3: lost.", 18)).toEqual({
      role: "tool",
      toolCallId: "call_7",
      content: "Order A1: shipped.\n[cut: 35 more characters]",
    });
  });

  it.each([
    ["an object, short enough", { temperature: 21 }, 100, '{"temperature":21}'],
    ["exactly maxChars", "Hello", 5, "Hello"],
    ["a list that is too long", [1, 2, 3, 4, 5], 5, "[1,2,\n[cut: 6 more characters]"],
    ["one character too many", "Hello!", 5, "Hello\n[cut: 1 more characters]"],
    ["a number", 12345, 3, "123\n[cut: 2 more characters]"],
    ["an empty text", "", 10, ""],
    ["a string is not put in quotes", "plain", 50, "plain"],
  ])("%s", (_name, result, maxChars, content) => {
    expect(toolMessage("x", result, maxChars)).toEqual({ role: "tool", toolCallId: "x", content });
  });

  it("cuts a big search result", () => {
    const results = Array.from({ length: 500 }, (_, i) => ({ id: i, title: `Result ${i}` }));
    const text = JSON.stringify(results);
    const { content } = toolMessage("search", results, 1000) as { content: string };
    expect(content).toBe(`${text.slice(0, 1000)}\n[cut: ${text.length - 1000} more characters]`);
  });
});
