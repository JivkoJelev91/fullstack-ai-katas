import { describe, expect, it } from "vitest";
import { llm, question } from "../../src/agents/task7/fake-agents";
import { delegate } from "../../src/agents/task7/task7";

// Tests 1-4 are the examples in task7.md, with the same data. Every test checks only what delegate returns.
// The fake model answers only the right messages; any others → "the model got: ...".
// npm run test:agents:7 1 runs only test 1; npm run try:agents:7 1 runs the same call without the tests.

describe("AGENT-007", () => {
  it("1. Example 1: a flight and a hotel", async () => {
    expect(await delegate(question, ["Find a flight", "Find a hotel"], llm)).toBe("Fly on Friday and stay at Hotel Roma.");
  });

  it("2. Example 2: only a hotel", async () => {
    expect(await delegate(question, ["Find a hotel"], llm)).toBe("Stay at Hotel Roma.");
  });

  it("3. Example 3: the museum throws, the hotel is still searched", async () => {
    expect(await delegate(question, ["Find a flight", "Find a museum", "Find a hotel"], llm)).toBe("Fly on Friday, stay at Hotel Roma. I found no museum.");
  });

  it("4. Example 4: a slow train, the reports stay in order", async () => {
    expect(await delegate(question, ["Find a slow train", "Find a hotel"], llm)).toBe("Take the train at 9:00 and stay at Hotel Roma.");
  });
});
