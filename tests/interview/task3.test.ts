import { describe, expect, it } from "vitest";
import { topQuestions } from "../../src/interview/task3/task3";

// Tests 1-4 are the examples in task3.md, with the same data. Every test checks only what topQuestions returns.
// npm run test:interview:3 1 runs only test 1; npm run try:interview:3 1 runs the same call without the tests.

describe("INT-003", () => {
  it("1. Example 1: price? 2 times, the others once, count = 2", () => {
    expect(topQuestions(["Price?", "Delivery?", "price?", "Returns?"], 2)).toEqual(["price?", "delivery?"]);
  });

  it("2. Example 2: a later question is asked more, count = 3", () => {
    expect(topQuestions(["Open today?", "Size?", "size?", "Colour?", "COLOUR?", "colour?"], 3)).toEqual(["colour?", "size?", "open today?"]);
  });

  it("3. Example 3: two questions equally often, count = 1", () => {
    expect(topQuestions(["Size?", "Refund?", "refund?", "SIZE?"], 1)).toEqual(["size?"]);
  });

  it("4. Example 4: fewer different questions than count = 5", () => {
    expect(topQuestions(["Gift card?", "Parking?", "PARKING?"], 5)).toEqual(["parking?", "gift card?"]);
  });
});
