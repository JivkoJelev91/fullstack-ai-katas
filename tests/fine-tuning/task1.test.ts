import { describe, expect, it } from "vitest";
import { recommend } from "../../src/fine-tuning/task1/task1";

describe("FT-001", () => {
  it.each([
    [true, true, 500, "both"],
    [true, false, 0, "rag"],
    [false, true, 500, "fine-tuning"],
    [false, true, 100, "prompting"],
    [false, false, 0, "prompting"],
  ])("factsChange %s, ownStyle %s, examples %d → %s", (factsChange, ownStyle, examples, expected) => {
    expect(recommend({ factsChange, ownStyle, examples })).toBe(expected);
  });

  it.each([
    [true, true, 499, "rag"],
    [false, false, 5000, "prompting"],
    [false, true, 10000, "fine-tuning"],
  ])("factsChange %s, ownStyle %s, examples %d → %s", (factsChange, ownStyle, examples, expected) => {
    expect(recommend({ factsChange, ownStyle, examples })).toBe(expected);
  });
});
