# Split by Headings

**Task ID:** RAG-001 · **File:** `src/rag/task1/task1.ts` · **Tests:** `npm run test:rag:1` · **Try:** F5 or `npm run try:rag:1`

## REQUIREMENT

A document with headings is best split at them, because every part is about one thing. Write `splitByHeading(text)`:

- A line that starts with `# ` (hash and space) is a heading and starts a new part. `#` without a space after it is not a heading.
- Return `{ heading, text }` for every part, in order: `heading` is the heading line without `# `, `text` is the lines under it joined with `\n`. A heading with no lines under it has `text: ""`.
- `text` always starts with a heading. `\n` in a text is a new line: `text.split("\n")` gives the lines.

## Example 1

```text
INPUT:  text = "# Setup\nInstall it.\nRun it.\n# Prices\nIt is free."
OUTPUT: [ { heading: "Setup", text: "Install it.\nRun it." },
          { heading: "Prices", text: "It is free." } ]
```

**Explanation:** two headings, so two parts. "Setup" has two lines under it, joined with `\n`.

## Example 2

```text
INPUT:  text = "# Intro\n# Setup\nInstall it."
OUTPUT: [ { heading: "Intro", text: "" },
          { heading: "Setup", text: "Install it." } ]
```

**Explanation:** the next line after "Intro" is already a heading, so "Intro" has no lines.

## Example 3

```text
INPUT:  text = "# Tags\n#cats #dogs"
OUTPUT: [ { heading: "Tags", text: "#cats #dogs" } ]
```

**Explanation:** `#cats` has no space after `#`, so it is a normal line.

## Example 4

```text
INPUT:  text = "# How to pay\nBy card.\nOr cash."
OUTPUT: [ { heading: "How to pay", text: "By card.\nOr cash." } ]
```

**Explanation:** one heading, so one part; the heading can have spaces.

## See your logs

Put `console.log` anywhere in `task1.ts`, then run `npm run try:rag:1` (or open `task1.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:rag:1 2`.
