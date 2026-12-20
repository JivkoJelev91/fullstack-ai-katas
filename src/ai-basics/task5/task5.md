# Ask Again

**Task ID:** BASIC-005 · **File:** `src/ai-basics/task5/task5.ts` · **Tests:** `npm run test:basics:5` · **Try:** F5 or `npm run try:basics:5`

## REQUIREMENT

Write `askForTicket(question, llm)`. It sends `question` to the model and returns the ticket from the model's answer.

A ticket is JSON where `category` is `"billing"`, `"bug"` or `"other"` and `urgent` is `true` or `false`, for example `{"category":"bug","urgent":true}`. Sometimes the model answers with something else, so the model is asked **at most two times**:

- The first answer is a ticket → return it. The model is asked once.
- The first answer is not a ticket → ask a second time. The model remembers nothing, so send the whole conversation: the question, the model's first answer, and your message saying what is wrong (any text). The second answer is a ticket → return it.
- The second answer is not a ticket either → throw an `Error`.

Ready in the starter: `ask(llm, messages)` sends messages to the model and returns its text. `readTicket(text)` returns the ticket, or `null` when the text is not a ticket.

## INPUT

`question`: what the user wrote. `llm`: the model; you only pass it to `ask`.

## OUTPUT

The ticket `{ category, urgent }`.

## EXPLANATION

### Example

```text
INPUT:  question = "I was charged twice"
OUTPUT: { category: "billing", urgent: false }
```

The model's first answer is `"Sure!"`: plain text, not JSON, so it is not a ticket (`readTicket` gives `null`). The second time the model gets these 3 messages:

```ts
[
  { role: "user", content: "I was charged twice" },
  { role: "assistant", content: "Sure!" },
  { role: "user", content: "That is not a ticket. Answer with JSON only." },
]
```

and answers `'{"category":"billing","urgent":false}'`. That is a ticket, so it is returned.

If the model had answered `"Sorry!"` the second time too, `askForTicket` would throw an `Error`.

## See your logs

Open `task5.ts` and press **F5**. It calls `askForTicket` once, with the example above, and shows only your `console.log`.
