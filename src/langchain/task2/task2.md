# Your Own Retriever

**Task ID:** LC-002 · **Level:** 1 · **File:** `src/langchain/task2/task2.ts` · **Tests:** `npm run test:langchain:2`

A **retriever** is the part that finds documents. LangChain gives you the class, and you write only how to search.

## Explanation

All retrievers have the same `invoke`, so any LangChain code can use yours. Inside, you decide how to search: in an array, in a database, anywhere.

The result must be `Document` objects. The text of a document is its `pageContent`.

## _getRelevantDocuments(query)

**REQUIREMENT:** Return a `Document` for every note that contains the `query`. The notes are in `this.notes`.

**INPUT:** the notes `["Buy milk", "Call Ann", "Sell milk"]`, `retriever.invoke("milk")`

**OUTPUT:** two documents with the texts `Buy milk` and `Sell milk`
