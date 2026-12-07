# Which Fields Need a Person

**Task ID:** AI-006 · **Level:** 1 · **File:** `src/ai/task6/task6.ts` · **Tests:** `npm run test:ai:6`

A model reads an invoice and fills in the fields. Most of them are right. A person checks only the doubtful ones, not all of them.

## Explanation

Many AI jobs look like this: a document goes in, an object comes out (you did it with a schema in BASIC-004). The model can also say how sure it is for each field: `confidence` from `0` (a guess) to `1` (sure). When it can't find a field at all, the value is `null`.

The app does not trust every field. Good fields are saved right away. The rest go to a screen where a person looks at them. This is called **human-in-the-loop**: the person checks 2 fields instead of 20.

`confidence` is only a hint from the model, not a proof. That is why the limit is a parameter: the team chooses it after looking at real results.

## splitForReview(fields, minConfidence)

`fields` is an object: the key is the field name, the value is `{ value, confidence }`.

**REQUIREMENT:**

1. Go through the fields in their order.
2. A field goes to `check` (a list of field names) when:
   - its `value` is `null`, or
   - its `value` is empty or only spaces, or
   - its `confidence` is **lower** than `minConfidence`.
3. Every other field goes to `accepted` as `name: value`, with the value as it is (not trimmed). A `confidence` exactly equal to `minConfidence` is accepted.
4. Return `{ accepted, check }`.

**INPUT:** `minConfidence` is `0.8`

```
{
  invoice: { value: "INV-7",  confidence: 0.95 },
  total:   { value: "120.50", confidence: 0.6 },
  dueDate: { value: null,     confidence: 0 }
}
```

**OUTPUT:**

```
{ accepted: { invoice: "INV-7" }, check: ["total", "dueDate"] }
```

More examples, all with `minConfidence` `0.8`:

| INPUT: fields | OUTPUT |
| --- | --- |
| `{ total: { value: "99", confidence: 0.8 } }` | `{ accepted: { total: "99" }, check: [] }` |
| `{ name: { value: "  ", confidence: 0.9 } }` | `{ accepted: {}, check: ["name"] }` |
| `{}` | `{ accepted: {}, check: [] }` |

## How to check your work

Run `npm run test:ai:6`.
