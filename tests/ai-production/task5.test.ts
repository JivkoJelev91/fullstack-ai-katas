import { describe, expect, it } from "vitest";
import { pickModel } from "../../src/ai-production/task5/task5";

describe("AIOPS-005", () => {
  it.each([
    [1205, 10, "new"],
    [1210, 10, "old"],
    [1299, 100, "new"],
  ])("user %d, %d percent → %s", (userNumber, percent, expected) => {
    expect(pickModel(userNumber, percent)).toBe(expected);
  });

  it.each([
    [5, 10, "new"],
    [9, 10, "new"],
    [100, 1, "new"],
    [142, 42, "old"],
    [1200, 0, "old"],
  ])("user %d, %d percent → %s", (userNumber, percent, expected) => {
    expect(pickModel(userNumber, percent)).toBe(expected);
  });
});
