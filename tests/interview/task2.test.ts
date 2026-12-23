import { describe, expect, it } from "vitest";
import { amountToPay } from "../../src/interview/task2/task2";

// Tests 1-3 are the examples in task2.md, with the same data. Every test checks only what amountToPay returns.
// npm run test:interview:2 1 runs only test 1; npm run try:interview:2 1 runs the same call without the tests.

describe("INT-002", () => {
  it("1. Example 1: Ana has two discounts, Boris none", () => {
    expect(amountToPay([
  { customer: "Ana", total: 100 },
  { customer: "Boris", total: 50 },
], [
  { id: "d1", percent: 10 },
  { id: "d2", percent: 20 },
], [
  { customer: "Ana", discountId: "d1" },
  { customer: "Ana", discountId: "d2" },
])).toEqual([80, 50]);
  });

  it("2. Example 2: the biggest discount is not the last one", () => {
    expect(amountToPay([
  { customer: "Ana", total: 200 },
  { customer: "Boris", total: 60 },
], [
  { id: "d1", percent: 10 },
  { id: "d2", percent: 20 },
], [
  { customer: "Ana", discountId: "d2" },
  { customer: "Boris", discountId: "d1" },
  { customer: "Ana", discountId: "d1" },
])).toEqual([160, 54]);
  });

  it("3. Example 3: a customer with two orders", () => {
    expect(amountToPay([
  { customer: "Vera", total: 40 },
  { customer: "Ana", total: 300 },
  { customer: "Vera", total: 80 },
], [
  { id: "spring", percent: 25 },
  { id: "club", percent: 5 },
  { id: "vip", percent: 50 },
], [
  { customer: "Vera", discountId: "club" },
  { customer: "Vera", discountId: "spring" },
  { customer: "Ana", discountId: "vip" },
])).toEqual([30, 150, 60]);
  });
});
