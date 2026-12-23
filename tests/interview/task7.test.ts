import { describe, expect, it } from "vitest";
import { stepOrder } from "../../src/interview/task7/task7";

// Tests 1-5 are the examples in task7.md, with the same data. Every test checks only what stepOrder returns or throws.
// npm run test:interview:7 1 runs only test 1; npm run try:interview:7 1 runs the same call without the tests.

describe("INT-007", () => {
  it("1. Example 1: email needs hotel and flight, hotel needs flight", () => {
    expect(stepOrder([
  { name: "email", needs: ["hotel", "flight"] },
  { name: "hotel", needs: ["flight"] },
  { name: "flight", needs: [] },
])).toEqual(["flight", "hotel", "email"]);
  });

  it("2. Example 2: several steps are ready", () => {
    expect(stepOrder([
  { name: "a", needs: ["c"] },
  { name: "b", needs: [] },
  { name: "c", needs: [] },
  { name: "d", needs: [] },
])).toEqual(["b", "c", "a", "d"]);
  });

  it("3. Example 3: a step gets ready before another one that was ready from the start", () => {
    expect(stepOrder([
  { name: "report", needs: ["sales"] },
  { name: "sales", needs: [] },
  { name: "chart", needs: [] },
])).toEqual(["sales", "report", "chart"]);
  });

  it("4. Example 4: a and b wait for each other", () => {
    expect(() => stepOrder([
  { name: "a", needs: ["b"] },
  { name: "b", needs: ["a"] },
])).toThrow(new Error("Circle"));
  });

  it("5. Example 5: a circle of three, another step is fine", () => {
    expect(() => stepOrder([
  { name: "ok", needs: [] },
  { name: "x", needs: ["y"] },
  { name: "y", needs: ["z"] },
  { name: "z", needs: ["x"] },
])).toThrow(new Error("Circle"));
  });
});
