import { describe, expect, it } from "vitest";
import { bill } from "../../src/interview/task9/task9";

// Tests 1-4 are the examples in task9.md, with the same data. Every test checks only what bill returns.
// npm run test:interview:9 1 runs only test 1; npm run try:interview:9 1 runs the same call without the tests.

describe("INT-009", () => {
  it("1. Example 1: part 1, the price", () => {
    expect(bill([
  { id: "u1", name: "Ana", freeTokens: 0 },
  { id: "u2", name: "Boris", freeTokens: 0 },
  { id: "u3", name: "Vera", freeTokens: 0 },
], [
  { id: "small", price: 1 },
  { id: "big", price: 10 },
], [
  { id: "r1", userId: "u1", modelId: "small", tokens: 3 },
  { id: "r2", userId: "u1", modelId: "big", tokens: 4 },
  { id: "r3", userId: "u2", modelId: "small", tokens: 7 },
])).toEqual([{ name: "Ana", total: 43 }, { name: "Boris", total: 7 }, { name: "Vera", total: 0 }]);
  });

  it("2. Example 2: part 2, r1 is saved twice", () => {
    expect(bill([
  { id: "u1", name: "Ana", freeTokens: 0 },
  { id: "u2", name: "Boris", freeTokens: 0 },
], [
  { id: "small", price: 1 },
  { id: "big", price: 10 },
], [
  { id: "r1", userId: "u1", modelId: "big", tokens: 2 },
  { id: "r2", userId: "u2", modelId: "small", tokens: 9 },
  { id: "r1", userId: "u1", modelId: "big", tokens: 2 },
  { id: "r3", userId: "u1", modelId: "big", tokens: 2 },
])).toEqual([{ name: "Ana", total: 40 }, { name: "Boris", total: 9 }]);
  });

  it("3. Example 3: part 3, free tokens", () => {
    expect(bill([
  { id: "u1", name: "Ana", freeTokens: 5 },
  { id: "u2", name: "Boris", freeTokens: 2 },
], [
  { id: "small", price: 1 },
  { id: "big", price: 10 },
], [
  { id: "r1", userId: "u1", modelId: "small", tokens: 3 },
  { id: "r2", userId: "u1", modelId: "big", tokens: 4 },
  { id: "r3", userId: "u2", modelId: "small", tokens: 8 },
])).toEqual([{ name: "Ana", total: 20 }, { name: "Boris", total: 6 }]);
  });

  it("4. Example 4: all three parts together", () => {
    expect(bill([
  { id: "u1", name: "Ana", freeTokens: 6 },
  { id: "u2", name: "Boris", freeTokens: 100 },
], [
  { id: "small", price: 1 },
  { id: "big", price: 10 },
], [
  { id: "r1", userId: "u1", modelId: "small", tokens: 4 },
  { id: "r1", userId: "u1", modelId: "small", tokens: 4 },
  { id: "r2", userId: "u2", modelId: "big", tokens: 5 },
  { id: "r3", userId: "u1", modelId: "big", tokens: 3 },
])).toEqual([{ name: "Ana", total: 10 }, { name: "Boris", total: 0 }]);
  });
});
