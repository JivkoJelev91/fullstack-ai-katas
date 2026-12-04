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

  it("works with a limit of 1", () => {
    const cache = new AnswerCache(1);
    cache.set("a", "1");
    cache.set("b", "2");
    expect([cache.get("a"), cache.get("b")]).toEqual([undefined, "2"]);
  });

  it("set counts as using it", () => {
    const cache = new AnswerCache(2);
    cache.set("a", "1");
    cache.set("b", "2");
    cache.set("a", "new");
    cache.set("c", "3");
    expect([cache.get("a"), cache.get("b"), cache.get("c")]).toEqual(["new", undefined, "3"]);
  });

  it("keeps only the last answers", () => {
    const cache = new AnswerCache(3);
    for (const key of ["a", "b", "c", "d", "e"]) cache.set(key, key);
    expect(["a", "b", "c", "d", "e"].map((key) => cache.get(key))).toEqual([undefined, undefined, "c", "d", "e"]);
  });
});
