# The Best Discount

**Task ID:** INT-002 · **Level:** 1 · **File:** `src/interview/task2/task2.ts` · **Tests:** `npm run test:interview:2`

One customer can have many discounts, and one discount can belong to many customers. `customerDiscounts` connects them.

## amountToPay(orders, discounts, customerDiscounts)

**REQUIREMENT:** For every order, return what the customer pays. Only their **biggest** discount counts. No discount means the full price.

**INPUT:**

```
orders:            Ana 100, Boris 50
discounts:         d1 10%, d2 20%
customerDiscounts: Ana-d1, Ana-d2
```

**OUTPUT:**

```
[80, 50]
```

Ana has 10% and 20%. The biggest is 20%, so she pays 80.
