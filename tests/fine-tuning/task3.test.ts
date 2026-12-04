import { describe, expect, it } from "vitest";
import { makeLabels } from "../../src/fine-tuning/task3/task3";

describe("FT-003", () => {
  it("learns only the assistant's tokens", () => {
    expect(makeLabels([{ id: 11, role: "user" }, { id: 12, role: "user" }, { id: 13, role: "assistant" }])).toEqual([-100, -100, 13]);
  });

  it.each([
    [[], []],
    [["user", "user"], [-100, -100]],
    [["assistant", "assistant"], [0, 1]],
    [["system", "user", "assistant"], [-100, -100, 2]],
    [["user", "assistant", "user", "assistant"], [-100, 1, -100, 3]],
  ] as Array<[Array<"system" | "user" | "assistant">, number[]]>)("%j → %j", (roles, expected) => {
    expect(makeLabels(roles.map((role, id) => ({ id, role })))).toEqual(expected);
  });
});
