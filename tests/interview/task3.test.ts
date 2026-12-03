import { describe, expect, it } from "vitest";
import { topQuestions } from "../../src/interview/task3/task3";

describe("INT-003", () => {
  it("returns the most asked questions first", () => {
    expect(topQuestions(["Price?", "Delivery?", "price?", "Returns?"], 2)).toEqual(["price?", "delivery?"]);
  });

  it("puts a later question first when it is asked more", () => {
    expect(topQuestions(["a", "b", "b", "c", "c", "c"], 3)).toEqual(["c", "b", "a"]);
  });

  it("returns fewer when there are not enough", () => {
    expect(topQuestions(["a", "A"], 5)).toEqual(["a"]);
  });
});
