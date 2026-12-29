# Check the Quotes

**Task ID:** RAG-005 · **File:** `src/rag/task5/task5.ts` · **Tests:** `npm run test:rag:5` · **Try:** F5 or `npm run try:rag:5`

## REQUIREMENT

Sometimes the model invents a quote; your code can check it. Write `wrongQuotes(quotes, sources)`: every quote has a `text` and the number of its `source` (`1` is `sources[0]`). A quote is right when its source contains its `text` exactly, with the same capital letters (`source.includes(text)`). Return the `text` of every wrong quote, in the order of `quotes`.

The `sources` of every example: `["Refunds take 5 days.", "Delivery is free."]`.

## Example 1

```text
INPUT:  quotes = [ { source: 1, text: "5 days" } ], sources = ["Refunds take 5 days.", "Delivery is free."]
OUTPUT: []
```

**Explanation:** source 1 contains "5 days", so the quote is right.

## Example 2

```text
INPUT:  quotes  = [ { source: 1, text: "9 days" }, { source: 2, text: "free" } ]
        sources = ["Refunds take 5 days.", "Delivery is free."]
OUTPUT: ["9 days"]
```

**Explanation:** source 1 says 5 days, not 9. "free" is in source 2, so it is right.

## Example 3

```text
INPUT:  quotes = [ { source: 1, text: "free" } ], sources = ["Refunds take 5 days.", "Delivery is free."]
OUTPUT: ["free"]
```

**Explanation:** "free" is in source 2, not in its source 1.

## Example 4

```text
INPUT:  quotes = [ { source: 1, text: "refunds" } ], sources = ["Refunds take 5 days.", "Delivery is free."]
OUTPUT: ["refunds"]
```

**Explanation:** source 1 has "Refunds" with a capital R, so "refunds" is not exactly in it.

## Example 5

```text
INPUT:  quotes  = [ { source: 1, text: "7 days" }, { source: 2, text: "10 euro" } ]
        sources = ["Refunds take 5 days.", "Delivery is free."]
OUTPUT: ["7 days", "10 euro"]
```

**Explanation:** both are invented.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:rag:5` (or open `task5.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:rag:5 2`.
