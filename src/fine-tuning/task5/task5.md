# The Training File

**Task ID:** FT-005 · **File:** `src/fine-tuning/task5/task5.ts` · **Tests:** `npm run test:ft:5` · **Try:** F5 or `npm run try:ft:5`

## REQUIREMENT

Fine-tuning (training a model more on your own examples) needs a file in the format JSONL: one text where every line is one JSON object. Every line shows the model one whole conversation. Write `toJsonl(system, examples)`: return that text.

- One line for every example, in order. There is `"\n"` between two lines, and none after the last one.
- A line is an object with one field, `messages`: a list of 3 messages, first `"system"` with the text `system`, then `"user"` with the `question`, then `"assistant"` with the `answer`.
- Every message has the fields `role` and `content`, in this order.

In the examples OUTPUT is shown as `console.log` prints it: every line of the text on its own line.

## Example 1

```text
INPUT:  system   = "You are a polite support agent."
        examples = [
                     { question: "Where is my order?", answer: "It arrives tomorrow." },
                     { question: "Can I return it?", answer: "Yes, within 30 days." },
                   ]
OUTPUT:
        {"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Where is my order?"},{"role":"assistant","content":"It arrives tomorrow."}]}
        {"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Can I return it?"},{"role":"assistant","content":"Yes, within 30 days."}]}
```

**Explanation:** two examples, so two lines. The system text is the same in both.

## Example 2

```text
INPUT:  system   = "Answer in steps."
        examples = [
                     { question: "How do I log in?", answer: "1. Open the app\n2. Click Log in" },
                     { question: "How do I pay?", answer: "By card." },
                   ]
OUTPUT:
        {"messages":[{"role":"system","content":"Answer in steps."},{"role":"user","content":"How do I log in?"},{"role":"assistant","content":"1. Open the app\n2. Click Log in"}]}
        {"messages":[{"role":"system","content":"Answer in steps."},{"role":"user","content":"How do I pay?"},{"role":"assistant","content":"By card."}]}
```

**Explanation:** the answer has a new line inside. In JSON it is written as `\n`, so the example is still on one line of the file.

## Example 3

```text
INPUT:  system   = "Say \"hi\" first."
        examples = [{ question: "What is \"AI\"?", answer: "hi, it's a model." }]
OUTPUT:
        {"messages":[{"role":"system","content":"Say \"hi\" first."},{"role":"user","content":"What is \"AI\"?"},{"role":"assistant","content":"hi, it's a model."}]}
```

**Explanation:** one example, so one line without `"\n"`. `JSON.stringify` writes a quote inside a text as `\"`.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:ft:5` (or open `task5.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:ft:5 2`.
