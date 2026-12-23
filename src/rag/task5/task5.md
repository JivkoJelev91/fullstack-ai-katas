# Check the Quotes

**Task ID:** RAG-005 · **File:** `src/rag/task5/task5.ts` · **Tests:** `npm run test:rag:5`

## REQUIREMENT

Sometimes the model invents a quote; your code can check it. Write `wrongQuotes(quotes, sources)`: every quote has a `text` and its `source` number (1 = the first source). Return the texts of the quotes that are not in their source.

## Example 1

```text
INPUT:  quotes  = [ { source: 1, text: "5 days" } ]
        sources = ["Refunds take 5 days.", "Delivery is free."]
OUTPUT: []
```

## Example 2

```text
INPUT:  quotes  = [ { source: 1, text: "9 days" }, { source: 2, text: "free" } ]
        sources = same as Example 1
OUTPUT: ["9 days"]
```

## Example 3

```text
INPUT:  quotes  = [ { source: 1, text: "free" } ]
        sources = same as Example 1
OUTPUT: ["free"]
```

**Explanation:** "free" is in source 2, not in its source 1.
