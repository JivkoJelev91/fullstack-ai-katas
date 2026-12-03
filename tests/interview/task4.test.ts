import { describe, expect, it } from "vitest";
import { type Meeting, busyHours } from "../../src/interview/task4/task4";

describe("INT-004", () => {
  it.each<[Meeting[], Meeting[]]>([
    [[[9, 11], [10, 12]], [[9, 12]]],
    [[[9, 10], [10, 11]], [[9, 11]]],
    [[[14, 15], [9, 10]], [[9, 10], [14, 15]]],
    [[[9, 17], [10, 11]], [[9, 17]]],
    [[], []],
  ])("%j → %j", (meetings, expected) => {
    expect(busyHours(meetings)).toEqual(expected);
  });

  it("does not change the input", () => {
    const meetings: Meeting[] = [[14, 15], [9, 11], [10, 12]];
    busyHours(meetings);
    expect(meetings).toEqual([[14, 15], [9, 11], [10, 12]]);
  });
});
