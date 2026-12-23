import { describe, expect, it } from "vitest";
import { searchMine } from "../../src/backend/task17/task17";

// Tests 1-4 are the examples in task17.md, with the same chunks. Every test checks only what searchMine returns.
// npm run test:backend:17 1 runs only test 1; npm run try:backend:17 1 runs the same call without the tests.

const chunks = () => [
  { userId: "u1", text: "Dogs bark.", vector: [0, 1] },
  { userId: "u1", text: "Cats and dogs.", vector: [1, 1] },
  { userId: "u1", text: "Cats purr.", vector: [1, 0] },
  { userId: "u2", text: "Bob's cat.", vector: [1, 0] },
];

describe("BACKEND-017", () => {
  it("1. Example 1: u1, query [1, 0], count = 2", () => {
    expect(searchMine(chunks(), "u1", [1, 0], 2)).toEqual(["Cats purr.", "Cats and dogs."]);
  });

  it("2. Example 2: u2, query [1, 0], count = 2", () => {
    expect(searchMine(chunks(), "u2", [1, 0], 2)).toEqual(["Bob's cat."]);
  });

  it("3. Example 3: u1, query [0, 1], count = 2", () => {
    expect(searchMine(chunks(), "u1", [0, 1], 2)).toEqual(["Dogs bark.", "Cats and dogs."]);
  });

  it("4. Example 4: nobody, query [1, 0], count = 5 → []", () => {
    expect(searchMine(chunks(), "nobody", [1, 0], 5)).toEqual([]);
  });
});
