import { describe, expect, it } from "vitest";
import { createLimiter } from "../../src/backend/task11/task11";

describe("BACKEND-011", () => {
  it("allows 2 requests per minute for every user", () => {
    const limiter = createLimiter(2);
    expect(limiter.allow("ann", 0), "ann, second 0: 1 of 2").toBe(true);
    expect(limiter.allow("ann", 10), "ann, second 10: 2 of 2").toBe(true);
    expect(limiter.allow("ann", 20), "ann, second 20: too many").toBe(false);
    expect(limiter.allow("bob", 20), "bob, second 20: his first").toBe(true);
    expect(limiter.allow("ann", 60), "ann, second 60: a new minute").toBe(true);
  });

  it.each([
    ["limit 1", 1, [0, 1, 2], [true, false, false]],
    ["limit 3", 3, [0, 1, 2, 3], [true, true, true, false]],
    ["second 59 is the same minute", 1, [0, 59, 60], [true, false, true]],
    ["the minute starts with the first request", 1, [30, 80, 90], [true, false, true]],
    ["a new minute has the whole limit", 2, [0, 1, 2, 60, 61, 62], [true, true, false, true, true, false]],
  ] as Array<[string, number, number[], boolean[]]>)("%s", (_name, limit, times, expected) => {
    const limiter = createLimiter(limit);
    expect(times.map((time) => limiter.allow("ann", time))).toEqual(expected);
  });

  it("a limited user doesn't stop the others", () => {
    const limiter = createLimiter(1);
    expect(["ann", "ann", "bob", "eve"].map((user) => limiter.allow(user, 0))).toEqual([true, false, true, true]);
  });
});
