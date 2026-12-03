import { describe, expect, it } from "vitest";
import { amountToPay } from "../../src/interview/task2/task2";

const discounts = [
  { id: "d1", percent: 10 },
  { id: "d2", percent: 20 },
];

describe("INT-002", () => {
  it("uses only the biggest discount", () => {
    const links = [
      { customer: "Ana", discountId: "d1" },
      { customer: "Ana", discountId: "d2" },
    ];
    expect(amountToPay([{ customer: "Ana", total: 100 }, { customer: "Boris", total: 50 }], discounts, links)).toEqual([80, 50]);
  });

  it("does not depend on the order of the discounts", () => {
    const links = [
      { customer: "Ana", discountId: "d2" },
      { customer: "Ana", discountId: "d1" },
    ];
    expect(amountToPay([{ customer: "Ana", total: 200 }], discounts, links)).toEqual([160]);
  });

  it("gives one discount to many customers", () => {
    const links = [
      { customer: "Ana", discountId: "d1" },
      { customer: "Boris", discountId: "d1" },
    ];
    expect(amountToPay([{ customer: "Ana", total: 100 }, { customer: "Boris", total: 50 }], discounts, links)).toEqual([90, 45]);
  });
});
