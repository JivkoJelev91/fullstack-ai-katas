import { describe, expect, it } from "vitest";
import { toolMessage } from "../../src/agents/task6/task6";

// Tests 1-6 are the examples in task6.md, with the same data. Every test checks only what toolMessage returns.
// npm run test:agents:6 1 runs only test 1; npm run try:agents:6 1 runs the same call without the tests.

describe("AGENT-006", () => {
  it("1. Example 1: 53 characters, maxChars = 18", () => {
    expect(toolMessage("call_7", "Order A1: shipped. Order B2: waiting. Order C3: lost.", 18)).toEqual({ role: "tool", toolCallId: "call_7", content: "Order A1: shipped.\n[cut: 35 more characters]" });
  });

  it("2. Example 2: an object, maxChars = 100", () => {
    expect(toolMessage("call_2", { temperature: 21 }, 100)).toEqual({ role: "tool", toolCallId: "call_2", content: "{\"temperature\":21}" });
  });

  it("3. Example 3: Hello, maxChars = 5", () => {
    expect(toolMessage("call_3", "Hello", 5)).toEqual({ role: "tool", toolCallId: "call_3", content: "Hello" });
  });

  it("4. Example 4: Hello!, maxChars = 5", () => {
    expect(toolMessage("call_4", "Hello!", 5)).toEqual({ role: "tool", toolCallId: "call_4", content: "Hello\n[cut: 1 more characters]" });
  });

  it("5. Example 5: [1, 2, 3, 4, 5], maxChars = 5", () => {
    expect(toolMessage("call_5", [1, 2, 3, 4, 5], 5)).toEqual({ role: "tool", toolCallId: "call_5", content: "[1,2,\n[cut: 6 more characters]" });
  });

  it("6. Example 6: 12345, maxChars = 3", () => {
    expect(toolMessage("call_6", 12345, 3)).toEqual({ role: "tool", toolCallId: "call_6", content: "123\n[cut: 2 more characters]" });
  });
});
