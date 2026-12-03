import { describe, expect, it } from "vitest";
import { scoreByCategory } from "../../src/ai-basics/task15/task15";

const right = (category: string) => ({ category, expected: "a", actual: "a" });
const wrong = (category: string) => ({ category, expected: "a", actual: "b" });

describe("BASIC-015", () => {
  it("returns the percent for every category", () => {
    expect(scoreByCategory([right("billing"), wrong("billing"), right("bug")])).toEqual({ billing: 50, bug: 100 });
  });

  it("returns 0 when every answer is wrong", () => {
    expect(scoreByCategory([wrong("bug"), wrong("bug")])).toEqual({ bug: 0 });
  });

  it("counts a category that appears in different places", () => {
    expect(scoreByCategory([right("bug"), right("billing"), right("bug"), wrong("bug"), wrong("bug")]).bug).toBe(50);
  });

  it("returns {} when there are no results", () => {
    expect(scoreByCategory([])).toEqual({});
  });
});
