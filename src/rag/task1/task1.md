# Split by Headings

**Task ID:** RAG-001 · **Level:** 1 · **File:** `src/rag/task1/task1.ts` · **Tests:** `npm run test:rag:1`

A document with headings is best split at them, because every part is about one thing.

## splitByHeading(text)

**REQUIREMENT:** A line that starts with `# ` is a heading and starts a new part. Return every part with its `heading` (without `# `) and its `text` (the lines under it). The text always starts with a heading.

**INPUT:**

```text
# Setup
Install it.
Run it.
# Prices
It is free.
```

**OUTPUT:**

```ts
[ { heading: "Setup", text: "Install it.\nRun it." },
  { heading: "Prices", text: "It is free." } ]
```
