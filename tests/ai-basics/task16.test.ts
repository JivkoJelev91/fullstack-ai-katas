import { describe, expect, it } from "vitest";
import { findRegressions } from "../../src/ai-basics/task16/task16";

// Tests 1-6 are the examples in task16.md, with the same data. Every test checks only what findRegressions returns.
// npm run test:basics:16 1 runs only test 1; npm run try:basics:16 1 runs the same call without the tests.

describe("BASIC-016", () => {
  it("1. Example 1: one of four got worse", () => {
    expect(findRegressions([{ id: "e1", passed: true }, { id: "e2", passed: true }, { id: "e3", passed: false }], [{ id: "e3", passed: true }, { id: "e2", passed: false }, { id: "e1", passed: true }, { id: "e4", passed: false }])).toEqual(["e2"]);
  });

  it("2. Example 2: the order of after", () => {
    expect(findRegressions([{ id: "a", passed: true }, { id: "b", passed: true }], [{ id: "b", passed: false }, { id: "a", passed: false }])).toEqual(["b", "a"]);
  });

  it("3. Example 3: everything broke", () => {
    expect(findRegressions([{ id: "a", passed: true }, { id: "b", passed: true }, { id: "c", passed: true }], [{ id: "a", passed: false }, { id: "b", passed: false }, { id: "c", passed: false }])).toEqual(["a", "b", "c"]);
  });

  it("4. Example 4: a new example fails", () => {
    expect(findRegressions([{ id: "a", passed: true }], [{ id: "a", passed: true }, { id: "b", passed: false }])).toEqual([]);
  });

  it("5. Example 5: it failed before too", () => {
    expect(findRegressions([{ id: "a", passed: false }], [{ id: "a", passed: false }])).toEqual([]);
  });

  it("6. Example 6: missing in after", () => {
    expect(findRegressions([{ id: "a", passed: true }, { id: "b", passed: true }], [{ id: "b", passed: true }])).toEqual([]);
  });
});
