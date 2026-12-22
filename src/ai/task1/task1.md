# Who Needs Help First

**Task ID:** AI-001 · **File:** `src/ai/task1/task1.ts` · **Tests:** `npm run test:ai:1` · **Try:** F5 or `npm run try:ai:1` · **Real model:** `npm run try:ai:1 1 real`

## REQUIREMENT

Write `triage(question, plan, llm)`. The model gives the question a priority (its answer `text`, JSON like `{"priority":"high"}`, is already in the starter). Then your rules: on the `"free"` plan, `"urgent"` becomes `"high"`. A person answers (`human: true`) only on the `"paid"` plan when the priority is `"high"` or `"urgent"`.

## Example 1

```text
INPUT:  question = "The site is down!", plan = "free", the model answers '{"priority":"urgent"}'
OUTPUT: { priority: "high", human: false }
```

**Explanation:** on the free plan, `"urgent"` becomes `"high"`. Free plan → no person.

## Example 2

```text
INPUT:  question = "We lost all our data!", plan = "paid", the model answers '{"priority":"urgent"}'
OUTPUT: { priority: "urgent", human: true }
```

**Explanation:** on the paid plan the priority stays. Paid and `"urgent"` → a person answers.

## Example 3

```text
INPUT:  question = "I can't log in", plan = "paid", the model answers '{"priority":"high"}'
OUTPUT: { priority: "high", human: true }
```

**Explanation:** paid and `"high"` → a person answers.

## Example 4

```text
INPUT:  question = "Do you have a dark mode?", plan = "paid", the model answers '{"priority":"low"}'
OUTPUT: { priority: "low", human: false }
```

**Explanation:** paid, but `"low"` is not `"high"` or `"urgent"` → no person.

## Example 5

```text
INPUT:  question = "Can I change my name?", plan = "free", the model answers '{"priority":"low"}'
OUTPUT: { priority: "low", human: false }
```

**Explanation:** nothing to change, and free plan → no person.

## See your logs

Put `console.log` anywhere in `task1.ts`, then run `npm run try:ai:1` (or open `task1.ts` and press **F5**). It calls `triage` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:ai:1 2`.

**With a real model:** add `real` at the end: `npm run try:ai:1 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one. This function sends only the customer's text and never asks for JSON, so a real model usually answers with plain text and you get an error. That is expected.
