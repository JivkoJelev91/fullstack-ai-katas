# WORK-001: The bot says 14 days for returns

**Task ID:** WORK-001 · **Code:** `src/real-work/shop-assistant/` · **Tests:** `npm run test:work:1` · **Repro:** `npm run try:work:1` · **Real model:** `npm run try:work:1 real`

> **From:** Mira, support lead · **Priority:** high
>
> Since Monday at least five customers were told by the bot that they have **14 days** to return an item. Our rule is **30 days** (help article "Returns"). Two of them sent angry mails, because we accepted their return only after a call. Please fix it, the bot must not invent rules.

Start with `README.md` in `shop-assistant`: it says how a question goes through the code.

## What we know

The log of one of the conversations:

```
POST /ask  question: "How many days do I have to return an item?"
  search   top 2: exchanges#0, returns#1
  model    claude-haiku-5-5, 412 input tokens, 9 output tokens
  answer   "You have 14 days."
```

The model did what the prompt says: it answered from the sources it got. So the question is why it got these sources.

## REQUIREMENT (done when)

1. `answerQuestion("How many days do I have to return an item?", llm)` sends the model sources where the **first** one is from the article `returns` and has the whole sentence `You have 30 days after delivery to send an item back.`
2. `splitIntoChunks(article)` makes **one chunk per section** of the article, in order. The text under `# Title` is the first section, and every `## Heading` starts a new one. A section that has no text is skipped.
3. The text of a chunk is `<article title>: <section text>` for the first section and `<article title> > <heading>: <section text>` for the others. The lines of a section are joined with one space, without spaces at the start or the end.
4. The ids stay `<article id>#<number>`, counted from 0.
5. What worked before still works: `How much does shipping cost?` gets a source from `shipping` first, `When do I get my refund money?` from `returns` and `Can I exchange for another size?` from `exchanges`. These tests ("still works") pass already before your fix. They are there so the fix doesn't break them.

For the article `returns` that is these 3 chunks:

```
returns#0  "Returns: We want you to love what you buy. If something is not right, we are happy to help. You have 30 days after delivery to send an item back. It must be unused and in its box."
returns#1  "Returns > How to return: Open your order, press Return and print the label. Drop the parcel at any post office."
returns#2  "Returns > Refunds: We send the money back within 5 days after the item arrives at our store."
```

## Example 1

```text
INPUT:  answerQuestion("How many days do I have to return an item?", llm)
OUTPUT: { answer: "You have 30 days.",
          sources: [ { id: "returns#0", articleId: "returns",
                       text: "Returns: We want you to love what you buy. If something is not right, we are happy to help. You have 30 days after delivery to send an item back. It must be unused and in its box." }, ... ] }
```

**Explanation:** with one chunk per section, the rule about 30 days is in one chunk, so the search finds it first.

## Example 2

```text
INPUT:  splitIntoChunks(<the article "returns">)
OUTPUT: returns#0  "Returns: We want you to love what you buy. If something is not right, we are happy to help. You have 30 days after delivery to send an item back. It must be unused and in its box."
        returns#1  "Returns > How to return: Open your order, press Return and print the label. Drop the parcel at any post office."
        returns#2  "Returns > Refunds: We send the money back within 5 days after the item arrives at our store."
```

**Explanation:** the text under `# Returns` is the first section; every `## Heading` starts a new one.

## How to work on a ticket

1. **Reproduce it.** `npm run try:work:1` asks the question and prints the sources and the answer. You see the same wrong answer as the customer.
2. **Find the cause.** Follow the question through the code and print what each step gives.
3. **Fix it, then prove it.** `npm run test:work:1` must pass, and `try:work:1` must show the right answer.
4. **Don't break the rest.** `npm run test:work` runs the tests of every ticket. The tests of other tickets may fail until you do them, but no test that passed before may fail now.

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:1` (or open `src/real-work/task1/try.ts` and press **F5**). It runs the repro once and shows your `console.log`.

**With a real model:** add `real` at the end: `npm run try:work:1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one. Reproduce the ticket with the fake model first: it always shows the same bug.
