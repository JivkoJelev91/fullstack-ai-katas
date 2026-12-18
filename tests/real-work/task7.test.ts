import { describe, expect, it } from "vitest";
import { MODEL_RESULTS, type ModelResult } from "../../src/real-work/shop-assistant/evals/model-results";
import { pickModel } from "../../src/real-work/shop-assistant/model-choice";

describe("WORK-007", () => {
  it.each([
    [0.9, 1000, "claude-haiku-5-5 + prompt v2"],
    [0.8, 3000, "claude-haiku-5-5 + prompt v2"],
    [0.94, 3000, "claude-sonnet-5-5"],
    [0.85, 310, "claude-haiku-5-5"],
  ])("minAccuracy %d, maxP95Ms %d → %s", (minAccuracy, maxP95Ms, model) => {
    expect(pickModel(MODEL_RESULTS, { minAccuracy, maxP95Ms })?.model).toBe(model);
  });

  it("accepts a model exactly at the limits", () => {
    expect(pickModel(MODEL_RESULTS, { minAccuracy: 0.97, maxP95Ms: 2600 })?.model).toBe("claude-opus-5-5");
  });

  it("returns null when no model meets the needs", () => {
    expect(pickModel(MODEL_RESULTS, { minAccuracy: 0.96, maxP95Ms: 1000 })).toBeNull();
  });

  it("returns the whole result and doesn't change the array", () => {
    const results: ModelResult[] = structuredClone(MODEL_RESULTS);
    expect(pickModel(results, { minAccuracy: 0.9, maxP95Ms: 1000 })).toEqual({ model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 });
    expect(results).toEqual(MODEL_RESULTS);
  });
});
