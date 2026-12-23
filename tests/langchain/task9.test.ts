import { describe, expect, it } from "vitest";
import { buildGraph } from "../../src/langchain/task9/task9";

// Tests 1-2 are the examples in task9.md, with the same data. Every test checks only what the graph returns.
// npm run test:langchain:9 1 runs only test 1; npm run try:langchain:9 1 runs the same call without the tests.

describe("LC-009", () => {
  it("1. Example 1: Varna", async () => {
    expect(await buildGraph().invoke({ city: "Varna" })).toEqual({
  city: "Varna",
  weather: "Sunny in Varna",
  weatherStep: 1,
  news: "Concert in Varna",
  newsStep: 1,
  summary: "Sunny in Varna. Concert in Varna.",
  summaryStep: 2,
});
  }, 20_000);

  it("2. Example 2: Sofia", async () => {
    expect(await buildGraph().invoke({ city: "Sofia" })).toEqual({
  city: "Sofia",
  weather: "Sunny in Sofia",
  weatherStep: 1,
  news: "Concert in Sofia",
  newsStep: 1,
  summary: "Sunny in Sofia. Concert in Sofia.",
  summaryStep: 2,
});
  }, 20_000);
});
