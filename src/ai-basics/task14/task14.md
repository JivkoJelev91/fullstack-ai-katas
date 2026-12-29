# Summarize Old Messages

**Task ID:** BASIC-014 · **File:** `src/ai-basics/task14/task14.ts` · **Tests:** `npm run test:basics:14` · **Try:** F5 or `npm run try:basics:14` · **Real model:** `npm run try:basics:14 1 real`

## REQUIREMENT

A long chat costs more with every message. Instead of throwing old messages away, replace them with a short summary. Write `compact(messages, keep, llm)`: if there are `keep` messages or fewer, return them without calling the model. Otherwise send the older ones to the model in one `user` message, one line each `<role>: <content>` (the lines joined with `\n`), and return `{ role: "user", content: "Summary: <the model's text>" }` followed by the last `keep` messages. `keep` is at least 1.

The model of the examples gives its answer only to the right message; to any other it answers `"the model got: <what it got>"`, so you see the mistake in OUTPUT.

## Example 1

```text
THE MODEL answers: "The user is Ana."

INPUT:  messages = [ { role: "user", content: "I am Ana" },
                     { role: "assistant", content: "Hi Ana" },
                     { role: "user", content: "Who am I?" } ]
        keep     = 1
OUTPUT: [ { role: "user", content: "Summary: The user is Ana." },
          { role: "user", content: "Who am I?" } ]
```

**Explanation:** the 2 older messages go to the model as `"user: I am Ana\nassistant: Hi Ana"`.

## Example 2

```text
THE MODEL answers: "Ana said hi."

INPUT:  messages = [ { role: "user", content: "I am Ana" },
                     { role: "assistant", content: "Hi Ana" },
                     { role: "user", content: "Who am I?" } ]
        keep     = 2
OUTPUT: [ { role: "user", content: "Summary: Ana said hi." },
          { role: "assistant", content: "Hi Ana" },
          { role: "user", content: "Who am I?" } ]
```

**Explanation:** only `"user: I am Ana"` is summarized.

## Example 3

```text
THE MODEL would answer: "The user is Ana."

INPUT:  messages = [ { role: "user", content: "I am Ana" },
                     { role: "assistant", content: "Hi Ana" },
                     { role: "user", content: "Who am I?" } ]
        keep     = 3
OUTPUT: [ { role: "user", content: "I am Ana" },
          { role: "assistant", content: "Hi Ana" },
          { role: "user", content: "Who am I?" } ]
```

**Explanation:** not more than `keep`, so the model is not called.

## Example 4

```text
THE MODEL answers: "Table for two."

INPUT:  messages = [ { role: "user", content: "Book a table" },
                     { role: "assistant", content: "For how many?" },
                     { role: "user", content: "Two" },
                     { role: "assistant", content: "Done, 19:00." } ]
        keep     = 2
OUTPUT: [ { role: "user", content: "Summary: Table for two." },
          { role: "user", content: "Two" },
          { role: "assistant", content: "Done, 19:00." } ]
```

**Explanation:** the first 2 of 4 messages go to the model as `"user: Book a table\nassistant: For how many?"`; the last 2 stay as they are.

## See your logs

Put `console.log` anywhere in `task14.ts`, then run `npm run try:basics:14` (or open `task14.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:basics:14 2`.

**With a real model:** add `real` at the end: `npm run try:basics:14 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
