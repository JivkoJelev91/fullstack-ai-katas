import { describe, expect, it } from "vitest";
import { checkTool } from "../../src/agents/task2/task2";

const read = { right: "read", dangerous: false };
const remove = { right: "delete", dangerous: true };

describe("AGENT-002", () => {
  it.each([
    [["read"], read, false, "run"],
    [["read"], remove, true, "denied"],
    [["delete"], remove, false, "ask"],
    [["delete"], remove, true, "run"],
  ])("rights %j, tool %j, approved %s → %s", (rights, tool, approved, expected) => {
    expect(checkTool(rights, tool, approved)).toBe(expected);
  });

  it.each([
    ["no rights, a safe tool", [], read, false, "denied"],
    ["no rights, approved", [], read, true, "denied"],
    ["two rights, a dangerous tool", ["read", "delete"], remove, false, "ask"],
    ["a safe tool needs no approval", ["read", "delete"], read, false, "run"],
  ] as const)("%s", (_name, rights, tool, approved, expected) => {
    expect(checkTool([...rights], tool, approved)).toBe(expected);
  });
});
