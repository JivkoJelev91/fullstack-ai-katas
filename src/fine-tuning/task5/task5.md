# The Training File

**Task ID:** FT-005 · **File:** `src/fine-tuning/task5/task5.ts` · **Tests:** `npm run test:ft:5` · **Try:** F5 or `npm run try:ft:5`

## REQUIREMENT

A fine-tuning file is JSONL: one JSON object per line, each a whole example conversation. Write `toJsonl(system, examples)`: for every example, in order, one line `JSON.stringify({ messages: [ { role: "system", content: system }, { role: "user", content: question }, { role: "assistant", content: answer } ] })` (keys in this order). Join the lines with `"\n"`, no new line at the end. No examples → `""`.

## Example 1

```text
INPUT:  system   = "You are a polite support agent."
        examples = [ { question: "Where is my order?", answer: "It arrives tomorrow." },
                     { question: "Can I return it?",   answer: "Yes, within 30 days." } ]
OUTPUT: (two lines)
{"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Where is my order?"},{"role":"assistant","content":"It arrives tomorrow."}]}
{"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Can I return it?"},{"role":"assistant","content":"Yes, within 30 days."}]}
```

**Explanation:** a new line inside a text becomes `\n` in the JSON, so it can't break the file into wrong lines.

## Example 2

```text
INPUT:  system = "You are a polite support agent.", examples = []
OUTPUT: ""
```

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:ft:5` (or open `task5.ts` and press **F5**). It calls `toJsonl` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:ft:5 2`.
