# Which Fields Need a Person

**Task ID:** AI-006 · **File:** `src/ai/task6/task6.ts` · **Tests:** `npm run test:ai:6` · **Try:** F5 or `npm run try:ai:6`

## REQUIREMENT

Write `splitForReview(fields, minConfidence)`. It splits the fields a model read from an invoice into two groups. A field goes to `check` (a person must check it) when its `value` is `null`, empty or only spaces, or its `confidence` is **lower** than `minConfidence`. Otherwise it goes to `accepted`, with its value as it is (not trimmed). Exactly `minConfidence` is accepted. Fields keep their order.

## Example 1

```text
INPUT:  minConfidence = 0.8
        fields = { invoice: { value: "INV-7", confidence: 0.95 },
                   total:   { value: "120.50", confidence: 0.6 },
                   dueDate: { value: null, confidence: 0 } }
OUTPUT: { accepted: { invoice: "INV-7" }, check: ["total", "dueDate"] }
```

**Explanation:** `invoice`: 0.95 is not lower than 0.8 → accepted. `total`: 0.6 is lower than 0.8 → check. `dueDate`: no value → check.

## Example 2

```text
INPUT:  minConfidence = 0.8, fields = { total: { value: "99", confidence: 0.8 } }
OUTPUT: { accepted: { total: "99" }, check: [] }
```

**Explanation:** 0.8 is exactly the limit, not lower → accepted.

## Example 3

```text
INPUT:  minConfidence = 0.8, fields = { name: { value: "  ", confidence: 0.9 } }
OUTPUT: { accepted: {}, check: ["name"] }
```

**Explanation:** the model is sure, but the value is only spaces → check.

## Example 4

```text
INPUT:  minConfidence = 0.8, fields = {}
OUTPUT: { accepted: {}, check: [] }
```

**Explanation:** no fields, both groups are empty.

## Example 5

```text
INPUT:  minConfidence = 0.8
        fields = { invoice: { value: "INV-7", confidence: 0.95 },
                   total:   { value: "120.50", confidence: 0.9 } }
OUTPUT: { accepted: { invoice: "INV-7", total: "120.50" }, check: [] }
```

**Explanation:** both are sure and have a value → both are in `accepted`.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:ai:6` (or open `task6.ts` and press **F5**). It calls `splitForReview` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:ai:6 2`.
