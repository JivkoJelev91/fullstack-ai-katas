# Examples in the Prompt

**Task ID:** BASIC-024 · **File:** `src/ai-basics/task24/task24.ts` · **Tests:** `npm run test:basics:24` · **Try:** F5 or `npm run try:basics:24`

## REQUIREMENT

A model follows examples better than instructions (few-shot). Write `buildMessages(instructions, examples, question)`: return the system message `instructions`, then for every example a `user` message with `input` and an `assistant` message with `output`, in order, then `question` as a `user` message. Don't change `examples`.

## Example 1

```text
INPUT:  instructions = "Answer with one word: positive or negative."
        examples     = [ { input: "I love it", output: "positive" },
                         { input: "It broke after a day", output: "negative" } ]
        question     = "Best purchase this year"
OUTPUT: [ { role: "system",    content: "Answer with one word: positive or negative." },
          { role: "user",      content: "I love it" },
          { role: "assistant", content: "positive" },
          { role: "user",      content: "It broke after a day" },
          { role: "assistant", content: "negative" },
          { role: "user",      content: "Best purchase this year" } ]
```

**Explanation:** each example becomes 2 messages, so 1 + 2 × 2 + 1 = 6.

## Example 2

```text
INPUT:  instructions = "Answer with one word: positive or negative.", examples = [], question = "Best purchase this year"
OUTPUT: [ { role: "system", content: "Answer with one word: positive or negative." },
          { role: "user",   content: "Best purchase this year" } ]
```

## See your logs

Put `console.log` anywhere in `task24.ts`, then run `npm run try:basics:24` (or open `task24.ts` and press **F5**). It calls `buildMessages` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:24 2`.
