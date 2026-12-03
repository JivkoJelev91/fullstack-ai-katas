/**
 * INT-002: The Best Discount
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:interview:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Order {
  customer: string;
  total: number;
}

export interface Discount {
  id: string;
  percent: number;
}

export interface CustomerDiscount {
  customer: string;
  discountId: string;
}

export function amountToPay(orders: Order[], discounts: Discount[], customerDiscounts: CustomerDiscount[]): number[] {
  throw new Error("Not implemented: amountToPay");
}
