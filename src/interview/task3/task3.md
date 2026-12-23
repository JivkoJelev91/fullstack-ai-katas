# Most Asked Questions

**Task ID:** INT-003 · **File:** `src/interview/task3/task3.ts` · **Tests:** `npm run test:interview:3` · **Try:** F5 or `npm run try:interview:3`

## REQUIREMENT

A shop wants to know what customers ask most. Write `topQuestions(questions, count)`: return the `count` most asked questions, the most asked first.

- Upper and lower case don't matter: `"Price?"` and `"price?"` are the same question. Return the questions in lower case.
- If two questions are asked equally often, the one that was asked first comes first.
- If there are fewer than `count` different questions, return all of them.

## Example 1

```text
INPUT:  questions = ["Price?", "Delivery?", "price?", "Returns?"]
        count     = 2
OUTPUT: ["price?", "delivery?"]
```

**Explanation:** `price?` was asked 2 times. `delivery?` and `returns?` were asked once, and `delivery?` was asked first.

## Example 2

```text
INPUT:  questions = ["Open today?", "Size?", "size?", "Colour?", "COLOUR?", "colour?"]
        count     = 3
OUTPUT: ["colour?", "size?", "open today?"]
```

**Explanation:** 3 times, 2 times, 1 time: the last question in the list is asked the most.

## Example 3

```text
INPUT:  questions = ["Size?", "Refund?", "refund?", "SIZE?"]
        count     = 1
OUTPUT: ["size?"]
```

**Explanation:** both are asked 2 times, and `size?` was asked first.

## Example 4

```text
INPUT:  questions = ["Gift card?", "Parking?", "PARKING?"]
        count     = 5
OUTPUT: ["parking?", "gift card?"]
```

**Explanation:** there are only 2 different questions, so 2 are returned, the most asked first.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:interview:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:interview:3 2`.
