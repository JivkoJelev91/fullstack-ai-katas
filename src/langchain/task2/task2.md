# Your Own Retriever

**Task ID:** LC-002 · **File:** `src/langchain/task2/task2.ts` · **Tests:** `npm run test:langchain:2` · **Try:** F5 or `npm run try:langchain:2`

## REQUIREMENT

A retriever is the part of LangChain that finds documents for a question. All retrievers are used in the same way, with `invoke(query)`, so you can change one for another. You only write how yours searches. Here it searches in a list of notes.

Write the method `_getRelevantDocuments(query)` of the class `NotesRetriever`. LangChain calls it when somebody calls `invoke(query)`.

- Find the notes in `this.notes` that contain the text `query`, exactly as it is written (`"Milk"` is not `"milk"`).
- For each of them return a `Document`, LangChain's object for a piece of text: its `pageContent` is the note. Keep the order of the notes.

Each example calls `new NotesRetriever(notes).invoke(query)`. `metadata: {}` in OUTPUT comes from LangChain by itself.

## Example 1

```text
INPUT:  notes = ["Buy milk", "Call Ann", "Sell milk", "Milk is cheap today"]
        query = "milk"
OUTPUT: [
          Document { pageContent: "Buy milk", metadata: {} },
          Document { pageContent: "Sell milk", metadata: {} },
        ]
```

**Explanation:** two notes contain `milk`. The last one has `Milk` with a big letter, so it is not found.

## Example 2

```text
INPUT:  notes = ["Buy milk", "Call Ann", "Sell milk", "Milk is cheap today"]
        query = "Sell milk"
OUTPUT: [
          Document { pageContent: "Sell milk", metadata: {} },
        ]
```

**Explanation:** the query can be more than one word; it is one text to look for.

## Example 3

```text
INPUT:  notes = ["Pay the rent", "Buy bread"]
        query = "pizza"
OUTPUT: []
```

**Explanation:** no note contains `pizza`.

## See your logs

Put `console.log` anywhere in `task2.ts`, then run `npm run try:langchain:2` (or open `task2.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:langchain:2 2`.
