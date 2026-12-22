# Ask Again

**Task ID:** BASIC-005 · **File:** `src/ai-basics/task5/task5.ts` · **Tests:** `npm run test:basics:5` · **Try:** F5 or `npm run try:basics:5` · **Real model:** `npm run try:basics:5 1 real`

## REQUIREMENT

Write `askForTicket(question, llm)`: send `question` to the model and return the ticket from its answer. The model is asked **at most two times**:

- the first answer is a ticket → return it;
- it is not → ask again with the whole conversation (the question, the bad answer, and your message saying what is wrong, any text); the second answer is a ticket → return it;
- the second answer is not a ticket either → throw an `Error`.

A ticket is JSON like `{"category":"bug","urgent":true}`, `category` is `"billing"`, `"bug"` or `"other"`. Ready in the starter: `ask(llm, messages)` returns the model's text, `readTicket(text)` returns the ticket or `null`.

## Example 1

```text
INPUT:  question = "I was charged twice"
        the model answers: "Sure!", then '{"category":"billing","urgent":false}'
OUTPUT: { category: "billing", urgent: false }
```

**Explanation:** `"Sure!"` is not a ticket, so the model is asked again with 3 messages: `"I was charged twice"` (user), `"Sure!"` (assistant), your correction (user). The second answer is a ticket.

## Example 2

```text
INPUT:  question = "The app crashes"
        the model answers: '{"category":"bug","urgent":true}'
OUTPUT: { category: "bug", urgent: true }
```

**Explanation:** the first answer is already a ticket, so the model is asked once.

## Example 3

```text
INPUT:  question = "Hello?"
        the model answers: "Hm", then "Sorry!"
OUTPUT: throws an Error
```

**Explanation:** two answers, neither is a ticket, and the model is not asked a third time.

## Example 4

```text
INPUT:  question = "Help"
        the model answers: '{"category":"pizza","urgent":true}', then '{"category":"bug","urgent":true}'
OUTPUT: { category: "bug", urgent: true }
```

**Explanation:** the first answer is JSON, but `"pizza"` is not a category, so it is not a ticket and the model is asked again.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:basics:5` (or open `task5.ts` and press **F5**). It calls `askForTicket` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:5 2`.

**With a real model:** add `real` at the end: `npm run try:basics:5 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one. This function sends only the customer's text and never asks for JSON, so a real model usually answers with plain text and you get an error. That is expected.
