import { describe, expect, it } from "vitest";
import { splitForReview } from "../../src/ai/task6/task6";

describe("AI-006", () => {
  it("accepts the sure fields and sends the rest to a person", () => {
    const fields = {
      invoice: { value: "INV-7", confidence: 0.95 },
      total: { value: "120.50", confidence: 0.6 },
      dueDate: { value: null, confidence: 0 },
    };
    expect(splitForReview(fields, 0.8)).toEqual({ accepted: { invoice: "INV-7" }, check: ["total", "dueDate"] });
  });

  it("accepts a confidence exactly at the limit", () => {
    expect(splitForReview({ total: { value: "99", confidence: 0.8 } }, 0.8)).toEqual({ accepted: { total: "99" }, check: [] });
  });

  it("checks a value with only spaces", () => {
    expect(splitForReview({ name: { value: "  ", confidence: 0.9 } }, 0.8)).toEqual({ accepted: {}, check: ["name"] });
  });

  it("checks an empty value", () => {
    expect(splitForReview({ name: { value: "", confidence: 1 } }, 0.8)).toEqual({ accepted: {}, check: ["name"] });
  });

  it("returns empty results for no fields", () => {
    expect(splitForReview({}, 0.8)).toEqual({ accepted: {}, check: [] });
  });

  it("checks a null value even when the model is sure", () => {
    expect(splitForReview({ dueDate: { value: null, confidence: 1 } }, 0.8)).toEqual({ accepted: {}, check: ["dueDate"] });
  });

  it("keeps the order of the fields in check", () => {
    const fields = {
      c: { value: "3", confidence: 0.1 },
      a: { value: "1", confidence: 0.9 },
      b: { value: null, confidence: 0.2 },
    };
    expect(splitForReview(fields, 0.5).check).toEqual(["c", "b"]);
  });

  it("uses the limit it is given", () => {
    const fields = { total: { value: "10", confidence: 0.7 } };
    expect(splitForReview(fields, 0.6)).toEqual({ accepted: { total: "10" }, check: [] });
    expect(splitForReview(fields, 0.9)).toEqual({ accepted: {}, check: ["total"] });
  });

  it("keeps the value as it is, without trimming", () => {
    expect(splitForReview({ name: { value: " Ana ", confidence: 0.9 } }, 0.8).accepted).toEqual({ name: " Ana " });
  });

  it("accepts every sure field, not only one", () => {
    const fields = { invoice: { value: "INV-7", confidence: 0.95 }, total: { value: "120.50", confidence: 0.9 } };
    expect(splitForReview(fields, 0.8)).toEqual({ accepted: { invoice: "INV-7", total: "120.50" }, check: [] });
  });
});
