# Which Fields Need a Person

**Task ID:** AI-006 · **File:** `src/ai/task6/task6.ts` · **Tests:** `npm run test:ai:6`

## REQUIREMENT

Write `splitForReview(fields, minConfidence)`. It splits the fields a model read from an invoice into two groups. A field goes to `check` (a person must check it) when its `value` is `null`, empty or only spaces, or its `confidence` is **lower** than `minConfidence`. Otherwise it goes to `accepted`, with its value as it is (not trimmed). Exactly `minConfidence` is accepted. Fields keep their order.

## INPUT

`fields`: key = field name, value = `{ value, confidence }`. `confidence` is how sure the model is, from `0` to `1`; `value` is `null` when the model found nothing. `minConfidence`: the limit.

## OUTPUT

`{ accepted, check }`: the good fields as `name: value`, and the names of the doubtful ones.

## EXPLANATION

Each example is a separate call. Your solution must work for all of them.

### Example 1

```text
INPUT:  minConfidence = 0.8
        fields = { invoice: { value: "INV-7", confidence: 0.95 },
                   total:   { value: "120.50", confidence: 0.6 },
                   dueDate: { value: null, confidence: 0 } }
OUTPUT: { accepted: { invoice: "INV-7" }, check: ["total", "dueDate"] }
```

`invoice`: 0.95 is not lower than 0.8 → accepted. `total`: 0.6 is lower than 0.8 → check. `dueDate`: no value → check.

### Example 2

```text
INPUT:  minConfidence = 0.8, fields = { total: { value: "99", confidence: 0.8 } }
OUTPUT: { accepted: { total: "99" }, check: [] }
```

0.8 is exactly the limit, not lower → accepted.

### Example 3

```text
INPUT:  minConfidence = 0.8, fields = { name: { value: "  ", confidence: 0.9 } }
OUTPUT: { accepted: {}, check: ["name"] }
```

The model is sure, but the value is only spaces → check.

### Example 4

```text
INPUT:  minConfidence = 0.8, fields = {}
OUTPUT: { accepted: {}, check: [] }
```

No fields, both groups are empty.
