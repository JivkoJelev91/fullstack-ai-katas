import { describe, expect, it } from "vitest";
import { readTexts } from "../../src/ai/task4/task4";

// Tests 1-4 are the examples in task4.md, with the same data. Every test checks only what readTexts returns.
// npm run test:ai:4 3 runs only test 3; npm run try:ai:4 3 runs the same call without the tests.
describe("AI-004", () => {
  it("1. Example 1: an event cut in the middle, then a whole one", async () => {
    expect(await readTexts(['data: {"te', 'xt":"Hel"}\n\ndata: {"text":"lo"}\n\n'])).toEqual(["Hel", "lo"]);
  });

  it("2. Example 2: the last event never gets its \\n\\n", async () => {
    expect(await readTexts(['data: {"text":"Hi"}\n\ndata: {"text":"Bye"}'])).toEqual(["Hi"]);
  });

  it("3. Example 3: the \\n\\n itself is cut in two", async () => {
    expect(await readTexts(['data: {"text":"o', 'ne"}\n', '\ndata: {"text":"two"}\n\n'])).toEqual(["one", "two"]);
  });

  it("4. Example 4: no chunks → []", async () => {
    expect(await readTexts([])).toEqual([]);
  });
});
