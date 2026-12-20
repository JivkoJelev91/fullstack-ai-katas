# The Best Discount

**Task ID:** INT-002 · **File:** `src/interview/task2/task2.ts` · **Tests:** `npm run test:interview:2`

## REQUIREMENT

One customer can have many discounts; `customerDiscounts` connects them. Write `amountToPay(orders, discounts, customerDiscounts)`: for every order return what the customer pays. Only their biggest discount counts; no discount → the full price.

## Example 1

```text
INPUT:  orders            = Ana 100, Boris 50
        discounts         = d1 10%, d2 20%
        customerDiscounts = Ana-d1, Ana-d2
OUTPUT: [80, 50]
```

**Explanation:** Ana's biggest is 20%, so 80. Boris has no discount.
