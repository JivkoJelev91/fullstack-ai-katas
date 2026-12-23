/**
 * INT-002: The Best Discount
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:interview:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Order {
  customer: string;
  /** The price before the discount. */
  total: number;
}

export interface Discount {
  id: string;
  /** 20 means 20% off. */
  percent: number;
}

export interface CustomerDiscount {
  /** The name of the customer, the same as in `orders`. */
  customer: string;
  /** The id of a discount in `discounts`. */
  discountId: string;
}

// ============================================================================
// YOUR CODE: only inside this function.
// orders: what was bought. discounts: all discounts. customerDiscounts: which customer has which discount.
// ============================================================================

export function amountToPay(orders: Order[], discounts: Discount[], customerDiscounts: CustomerDiscount[]): number[] {
  throw new Error("Not implemented: amountToPay");
}
