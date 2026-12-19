# Which Fields Need a Person

**Task ID:** AI-006 · **File:** `src/ai/task6/task6.ts` · **Tests:** `npm run test:ai:6`

## INPUT

`fields`: what the model read from an invoice. Key = field name, value = `{ value, confidence }`. `confidence` is how sure the model is, from `0` to `1`. `value` is `null` when the model found nothing. `minConfidence`: the limit.

## OUTPUT

`{ accepted, check }`: the good fields as `name: value`, and the names of the doubtful fields, for a person to check.

INPUT, with `minConfidence` = `0.8`:

```ts
{ invoice: { value: "INV-7", confidence: 0.95 }, total: { value: "120.50", confidence: 0.6 }, dueDate: { value: null, confidence: 0 } }
```

OUTPUT: `{ accepted: { invoice: "INV-7" }, check: ["total", "dueDate"] }`

| INPUT (`minConfidence` = `0.8`) | OUTPUT |
| --- | --- |
| `{ total: { value: "99", confidence: 0.8 } }` | `{ accepted: { total: "99" }, check: [] }` |
| `{ name: { value: "  ", confidence: 0.9 } }` | `{ accepted: {}, check: ["name"] }` |
| `{}` | `{ accepted: {}, check: [] }` |

## EXPLANATION

1. Go through the fields in order (`Object.entries(fields)`).
2. The field goes to `check` when its `value` is `null`, empty or only spaces, or its `confidence` is **lower** than `minConfidence`.
3. Otherwise it goes to `accepted`, with the value as it is (not trimmed). Exactly `minConfidence` is accepted.
