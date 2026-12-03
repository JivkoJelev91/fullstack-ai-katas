# Most Asked Questions

**Task ID:** INT-003 · **Level:** 1 · **File:** `src/interview/task3/task3.ts` · **Tests:** `npm run test:interview:3`

Your chat saves every question. You want to see what people ask most.

## topQuestions(questions, count)

**REQUIREMENT:** Return the `count` most asked questions, the most asked first. Big and small letters are the same. If two are asked equally often, the one that was asked first comes first. Return them in small letters.

**INPUT:** `["Price?", "Delivery?", "price?", "Returns?"]`, `2`

**OUTPUT:** `["price?", "delivery?"]`

`price?` was asked 2 times. `delivery?` and `returns?` were asked once, and `delivery?` came first.
