# Your Own Retriever

**Task ID:** LC-002 · **File:** `src/langchain/task2/task2.ts` · **Tests:** `npm run test:langchain:2`

## REQUIREMENT

A retriever finds documents; all retrievers have the same `invoke`, and you write only how to search. Write `_getRelevantDocuments(query)`: return a `Document` (its text is `pageContent`) for every note in `this.notes` that contains `query`.

## Example 1

```text
INPUT:  notes = ["Buy milk", "Call Ann", "Sell milk"], retriever.invoke("milk")
OUTPUT: [ Document { pageContent: "Buy milk" }, Document { pageContent: "Sell milk" } ]
```
