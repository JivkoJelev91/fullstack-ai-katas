import { describe, expect, it } from "vitest";
import { llm } from "../../src/agents/task8/fake-agents";
import { askSubagents } from "../../src/agents/task8/task8";

// Tests 1-4 are the examples in task8.md, with the same data. Every test checks only what askSubagents returns.
// npm run test:agents:8 1 runs only test 1; npm run try:agents:8 1 runs the same call without the tests.

describe("AGENT-008", () => {
  it("1. Example 1: both work", async () => {
    expect(await askSubagents(["Find a flight", "Find a hotel"], llm)).toEqual([
      { task: "Find a flight", answer: "Friday 18:00, 90 euro" },
      { task: "Find a hotel", answer: "Hotel Roma, 80 euro" },
    ]);
  });

  it("2. Example 2: the museum fails", async () => {
    expect(await askSubagents(["Find a flight", "Find a museum", "Find a hotel"], llm)).toEqual([
      { task: "Find a flight", answer: "Friday 18:00, 90 euro" },
      { task: "Find a museum", answer: "failed: no internet" },
      { task: "Find a hotel", answer: "Hotel Roma, 80 euro" },
    ]);
  });

  it("3. Example 3: the first one fails, the second is slow", async () => {
    expect(await askSubagents(["Find a museum", "Find a slow train"], llm)).toEqual([
      { task: "Find a museum", answer: "failed: no internet" },
      { task: "Find a slow train", answer: "Train at 9:00" },
    ]);
  });

  it("4. Example 4: both fail", async () => {
    expect(await askSubagents(["Find a museum", "Find a parking"], llm)).toEqual([
      { task: "Find a museum", answer: "failed: no internet" },
      { task: "Find a parking", answer: "failed: page not found" },
    ]);
  });
});
