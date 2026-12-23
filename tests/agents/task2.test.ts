import { describe, expect, it } from "vitest";
import { checkTool } from "../../src/agents/task2/task2";

// Tests 1-6 are the examples in task2.md, with the same data. Every test checks only what checkTool returns.
// npm run test:agents:2 1 runs only test 1; npm run try:agents:2 1 runs the same call without the tests.

describe("AGENT-002", () => {
  it("1. Example 1: [\"read\"], { right: \"read\", dangerous: false }, false", () => {
    expect(checkTool(["read"], { right: "read", dangerous: false }, false)).toEqual("run");
  });

  it("2. Example 2: [\"read\"], { right: \"delete\", dangerous: true }, true", () => {
    expect(checkTool(["read"], { right: "delete", dangerous: true }, true)).toEqual("denied");
  });

  it("3. Example 3: [\"delete\"], { right: \"delete\", dangerous: true }, false", () => {
    expect(checkTool(["delete"], { right: "delete", dangerous: true }, false)).toEqual("ask");
  });

  it("4. Example 4: [\"delete\"], { right: \"delete\", dangerous: true }, true", () => {
    expect(checkTool(["delete"], { right: "delete", dangerous: true }, true)).toEqual("run");
  });

  it("5. Example 5: [\"write\"], { right: \"delete\", dangerous: true }, false", () => {
    expect(checkTool(["write"], { right: "delete", dangerous: true }, false)).toEqual("denied");
  });

  it("6. Example 6: [\"read\", \"delete\"], { right: \"read\", dangerous: false }, false", () => {
    expect(checkTool(["read", "delete"], { right: "read", dangerous: false }, false)).toEqual("run");
  });
});
