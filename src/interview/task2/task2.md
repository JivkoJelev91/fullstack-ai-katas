# The Best Discount

**Task ID:** INT-002 · **File:** `src/interview/task2/task2.ts` · **Tests:** `npm run test:interview:2` · **Try:** F5 or `npm run try:interview:2`

## REQUIREMENT

A customer can have many discounts, and many customers can have the same discount, so a third list connects them: one item in `customerDiscounts` means "this customer has this discount". Write `amountToPay(orders, discounts, customerDiscounts)`: return one number for every order, in the order of `orders`: what the customer pays.

- `percent: 20` means 20% off: from 100 the customer pays 80.
- If the customer has many discounts, only the biggest one counts. They are not added together.
- If the customer has no discount, they pay the whole `total`.

## Example 1

```text
INPUT:  orders            = [
                              { customer: "Ana", total: 100 },
                              { customer: "Boris", total: 50 },
                            ]
        discounts         = [
                              { id: "d1", percent: 10 },
                              { id: "d2", percent: 20 },
                            ]
        customerDiscounts = [
                              { customer: "Ana", discountId: "d1" },
                              { customer: "Ana", discountId: "d2" },
                            ]
OUTPUT: [80, 50]
```

**Explanation:** Ana has 10% and 20%; the biggest is 20%, so she pays 80. Boris has no discount.

## Example 2

```text
INPUT:  orders            = [
                              { customer: "Ana", total: 200 },
                              { customer: "Boris", total: 60 },
                            ]
        discounts         = [
                              { id: "d1", percent: 10 },
                              { id: "d2", percent: 20 },
                            ]
        customerDiscounts = [
                              { customer: "Ana", discountId: "d2" },
                              { customer: "Boris", discountId: "d1" },
                              { customer: "Ana", discountId: "d1" },
                            ]
OUTPUT: [160, 54]
```

**Explanation:** Ana's biggest discount is the first one in the list this time. Boris has 10% off.

## Example 3

```text
INPUT:  orders            = [
                              { customer: "Vera", total: 40 },
                              { customer: "Ana", total: 300 },
                              { customer: "Vera", total: 80 },
                            ]
        discounts         = [
                              { id: "spring", percent: 25 },
                              { id: "club", percent: 5 },
                              { id: "vip", percent: 50 },
                            ]
        customerDiscounts = [
                              { customer: "Vera", discountId: "club" },
                              { customer: "Vera", discountId: "spring" },
                              { customer: "Ana", discountId: "vip" },
                            ]
OUTPUT: [30, 150, 60]
```

**Explanation:** Vera has two orders, and 25% counts for both. Ana has 50% off.

## See your logs

Put `console.log` anywhere in `task2.ts`, then run `npm run try:interview:2` (or open `task2.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:interview:2 2`.
