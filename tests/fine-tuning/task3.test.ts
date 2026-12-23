import { describe, expect, it } from "vitest";
import { makeLabels } from "../../src/fine-tuning/task3/task3";

// Tests 1-3 are the examples in task3.md, with the same data. Every test checks only what makeLabels returns.
// npm run test:ft:3 1 runs only test 1; npm run try:ft:3 1 runs the same call without the tests.

describe("FT-003", () => {
  it("1. Example 1: two user tokens, one assistant token", () => {
    expect(makeLabels([{ id: 11, role: "user" }, { id: 12, role: "user" }, { id: 13, role: "assistant" }])).toEqual([-100, -100, 13]);
  });

  it("2. Example 2: system, user, two assistant tokens", () => {
    expect(makeLabels([
  { id: 7, role: "system" },
  { id: 21, role: "user" },
  { id: 35, role: "assistant" },
  { id: 36, role: "assistant" },
])).toEqual([-100, -100, 35, 36]);
  });

  it("3. Example 3: two questions with answers", () => {
    expect(makeLabels([
  { id: 41, role: "user" },
  { id: 52, role: "assistant" },
  { id: 43, role: "user" },
  { id: 54, role: "assistant" },
  { id: 55, role: "assistant" },
])).toEqual([-100, 52, -100, 54, 55]);
  });
});
