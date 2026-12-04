# Check the Quotes

**Task ID:** RAG-005 · **Level:** 1 · **File:** `src/rag/task5/task5.ts` · **Tests:** `npm run test:rag:5`

The model says "the document says so". Sometimes it invents the quote. Your code can check it.

## wrongQuotes(quotes, sources)

**REQUIREMENT:** Every quote has a `text` and the number of its `source` (1 is the first source). Return the texts of the quotes that are **not** in their source.

`sources` is `["Refunds take 5 days.", "Delivery is free."]`

| INPUT: quotes | OUTPUT |
| --- | --- |
| `[{ source: 1, text: "5 days" }]` | `[]` |
| `[{ source: 1, text: "9 days" }, { source: 2, text: "free" }]` | `["9 days"]` |
| `[{ source: 1, text: "free" }]` | `["free"]` (it is in the other source) |
