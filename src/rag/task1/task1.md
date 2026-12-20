# Split by Headings

**Task ID:** RAG-001 · **File:** `src/rag/task1/task1.ts` · **Tests:** `npm run test:rag:1`

## REQUIREMENT

A document with headings is best split at them, because every part is about one thing. Write `splitByHeading(text)`: a line that starts with `# ` is a heading and starts a new part. Return `{ heading, text }` for every part: the heading without `# `, the lines under it joined with a new line. The text always starts with a heading.

## Example 1

```text
INPUT:  text = "# Setup\nInstall it.\nRun it.\n# Prices\nIt is free."
OUTPUT: [ { heading: "Setup", text: "Install it.\nRun it." },
          { heading: "Prices", text: "It is free." } ]
```
