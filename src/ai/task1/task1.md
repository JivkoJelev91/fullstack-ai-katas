# Who Needs Help First

**Task ID:** AI-001 · **File:** `src/ai/task1/task1.ts` · **Tests:** `npm run test:ai:1`

## REQUIREMENT

Write `triage(question, plan, llm)`. The model gives the question a priority (its answer `text`, JSON like `{"priority":"high"}`, is already in the starter). Then your rules: on the `"free"` plan, `"urgent"` becomes `"high"`. A person answers (`human: true`) only on the `"paid"` plan when the priority is `"high"` or `"urgent"`.

## INPUT

`question`: what the user wrote. `plan`: `"free"` or `"paid"`. `llm`: the model (the call is already in the starter).

## OUTPUT

`{ priority, human }`.

## EXPLANATION

Each example is a separate call of `triage`. In every example the model is called **once**.

### Example 1

```text
INPUT:  question = "The site is down!", plan = "free", the model answers '{"priority":"urgent"}'
OUTPUT: { priority: "high", human: false }
```

On the free plan, `"urgent"` becomes `"high"`. Free plan → no person.

### Example 2

```text
INPUT:  question = "We lost all our data!", plan = "paid", the model answers '{"priority":"urgent"}'
OUTPUT: { priority: "urgent", human: true }
```

On the paid plan the priority stays. Paid and `"urgent"` → a person answers.

### Example 3

```text
INPUT:  question = "I can't log in", plan = "paid", the model answers '{"priority":"high"}'
OUTPUT: { priority: "high", human: true }
```

Paid and `"high"` → a person answers.

### Example 4

```text
INPUT:  question = "Do you have a dark mode?", plan = "paid", the model answers '{"priority":"low"}'
OUTPUT: { priority: "low", human: false }
```

Paid, but `"low"` is not `"high"` or `"urgent"` → no person.

### Example 5

```text
INPUT:  question = "Can I change my name?", plan = "free", the model answers '{"priority":"low"}'
OUTPUT: { priority: "low", human: false }
```

Nothing to change, and free plan → no person.
