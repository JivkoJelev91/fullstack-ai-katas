import { describe, expect, it } from "vitest";
import { AnswerCache } from "../../src/interview/task5/task5";

describe("INT-005", () => {
  it("returns a saved answer, or undefined", () => {
    const cache = new AnswerCache(2);
    cache.set("a", "1");
    expect(cache.get("a")).toBe("1");
    expect(cache.get("b")).toBeUndefined();
  });

  it("removes the oldest answer when it is full", () => {
    const cache = new AnswerCache(2);
    cache.set("a", "1");
    cache.set("b", "2");
    cache.set("c", "3");
    expect([cache.get("a"), cache.get("b"), cache.get("c")]).toEqual([undefined, "2", "3"]);
  });

  it("keeps an answer that was just read", () => {
    const cache = new AnswerCache(2);
    cache.set("a", "1");
    cache.set("b", "2");
    cache.get("a");
    cache.set("c", "3");
    expect([cache.get("a"), cache.get("b"), cache.get("c")]).toEqual(["1", undefined, "3"]);
  });

  it("removes nothing when an answer is only replaced", () => {
    const cache = new AnswerCache(2);
    cache.set("a", "1");
    cache.set("b", "2");
    cache.set("a", "new");
    expect([cache.get("a"), cache.get("b")]).toEqual(["new", "2"]);
  });
});
