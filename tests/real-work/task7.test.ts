import { describe, expect, it } from "vitest";
import { MODEL_RESULTS } from "../../src/real-work/shop-assistant/evals/model-results";
import { pickModel } from "../../src/real-work/shop-assistant/model-choice";

// Tests 1-6 are the examples in task7.md, with the same data. Every test checks only what the code returns.
// npm run test:work:7 1 runs only test 1; npm run try:work:7 1 runs the same call without the tests.

describe("WORK-007", () => {
  it("1. Example 1: the needs of the ticket", () => {
    expect(pickModel(MODEL_RESULTS, { minAccuracy: 0.9, maxP95Ms: 1000 })).toEqual({ model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 });
  });

  it("2. Example 2: two models with the same price", () => {
    expect(pickModel(MODEL_RESULTS, { minAccuracy: 0.8, maxP95Ms: 3000 })).toEqual({ model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 });
  });

  it("3. Example 3: at least 94% right", () => {
    expect(pickModel(MODEL_RESULTS, { minAccuracy: 0.94, maxP95Ms: 3000 })).toEqual({ model: "claude-sonnet-5-5", accuracy: 0.95, p95Ms: 900, costPer1k: 0.65 });
  });

  it("4. Example 4: under 310 ms", () => {
    expect(pickModel(MODEL_RESULTS, { minAccuracy: 0.85, maxP95Ms: 310 })).toEqual({ model: "claude-haiku-5-5", accuracy: 0.88, p95Ms: 300, costPer1k: 0.03 });
  });

  it("5. Example 5: exactly at the limits", () => {
    expect(pickModel(MODEL_RESULTS, { minAccuracy: 0.97, maxP95Ms: 2600 })).toEqual({ model: "claude-opus-5-5", accuracy: 0.97, p95Ms: 2600, costPer1k: 1.3 });
  });

  it("6. Example 6: no model is good enough", () => {
    expect(pickModel(MODEL_RESULTS, { minAccuracy: 0.96, maxP95Ms: 1000 })).toEqual(null);
  });
});
