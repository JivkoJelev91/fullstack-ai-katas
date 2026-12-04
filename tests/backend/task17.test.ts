import { describe, expect, it } from "vitest";
import { searchMine } from "../../src/backend/task17/task17";

const chunks = [
  { userId: "u1", text: "Dogs bark.", vector: [0, 1] },
  { userId: "u1", text: "Cats and dogs.", vector: [1, 1] },
  { userId: "u1", text: "Cats purr.", vector: [1, 0] },
  { userId: "u2", text: "Bob's cat.", vector: [1, 0] },
];

describe("BACKEND-017", () => {
  it("returns the most similar texts of this user", () => {
    expect(searchMine(chunks, "u1", [1, 0], 2)).toEqual(["Cats purr.", "Cats and dogs."]);
  });

  it("never returns another user's text", () => {
    expect(searchMine(chunks, "u2", [1, 0], 2)).toEqual(["Bob's cat."]);
  });

  it.each([
    ["u1", [1, 0], 1, ["Cats purr."]],
    ["u1", [0, 1], 2, ["Dogs bark.", "Cats and dogs."]],
    ["u1", [1, 1], 1, ["Cats and dogs."]],
    ["u1", [1, 0], 10, ["Cats purr.", "Cats and dogs.", "Dogs bark."]],
    ["nobody", [1, 0], 5, []],
  ] as Array<[string, number[], number, string[]]>)("user %s, query %j, count %d → %j", (userId, query, count, expected) => {
    expect(searchMine(chunks, userId, query, count)).toEqual(expected);
  });
});
