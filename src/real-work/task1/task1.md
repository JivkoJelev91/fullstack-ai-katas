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

Change `splitIntoChunks(article)` in `chunker.ts`. Today it cuts the text every 80 characters. After the fix it makes **one chunk per section** of the article, in order:

1. The text under `# Title` is the first section. Every line that starts with `## ` is a heading and starts a new section.
2. A section without text gives no chunk.
3. The `text` of a chunk is `<article title>: <section text>` for the first section, and `<article title> > <heading>: <section text>` for the others.
4. In the section text the lines are joined with one space; empty lines and spaces at the ends of a line are dropped.
5. The `id` stays `<article id>#<number>`. The number counts the chunks from 0.

The search (`retriever.ts`) and the prompt don't change. In the examples `answerQuestion` gets a fake model that answers from the first source that names a number of days or a price, like the real one did.

## Example 1: `answerQuestion`

```text
INPUT:  question = "How many days do I have to return an item?"
OUTPUT: {
          answer: "You have 30 days.",
          sources: [
            { id: "returns#0", articleId: "returns", text: "Returns: We want you to love what you buy. If something is not right, we are happy to help. You have 30 days after delivery to send an item back. It must be unused and in its box." },
            { id: "returns#2", articleId: "returns", text: "Returns > Refunds: We send the money back within 5 days after the item arrives at our store." },
          ],
        }
```

**Explanation:** the rule about 30 days is now in one chunk together with the word "Returns", so the search finds it first.

## Example 2: `splitIntoChunks`

```text
INPUT:  article = { id: "returns", title: "Returns",
                    text: "# Returns\n\nWe want you to love what you buy. If something is not right, we are happy to help. You have 30 days after delivery to send an item back. It must be unused and in its box.\n\n## How to return\n\nOpen your order, press Return and print the label. Drop the parcel at any post office.\n\n## Refunds\n\nWe send the money back within 5 days after the item arrives at our store." }
OUTPUT: [
          { id: "returns#0", articleId: "returns", text: "Returns: We want you to love what you buy. If something is not right, we are happy to help. You have 30 days after delivery to send an item back. It must be unused and in its box." },
          { id: "returns#1", articleId: "returns", text: "Returns > How to return: Open your order, press Return and print the label. Drop the parcel at any post office." },
          { id: "returns#2", articleId: "returns", text: "Returns > Refunds: We send the money back within 5 days after the item arrives at our store." },
        ]
```

**Explanation:** three sections: the text under `# Returns`, then `## How to return` and `## Refunds`.

## Example 3: `splitIntoChunks`

```text
INPUT:  article = { id: "x", title: "Help",
                    text: "# Help\n\n## Empty\n\n## Two lines\n\nFirst line.\nSecond line.  \n\nThird." }
OUTPUT: [{ id: "x#0", articleId: "x", text: "Help > Two lines: First line. Second line. Third." }]
```

**Explanation:** there is no text under `# Help` and under `## Empty`, so they give no chunk, and the first chunk has number 0. After "Second line." there are two spaces in the text; they are dropped.

## Example 4: `answerQuestion`

```text
INPUT:  question = "How much does shipping cost?"
OUTPUT: {
          answer: "It costs 4 euros.",
          sources: [
            { id: "shipping#1", articleId: "shipping", text: "Shipping > Shipping costs: Shipping is free for orders over 50 euros. Below that it costs 4 euros." },
            { id: "shipping#0", articleId: "shipping", text: "Shipping: We ship every order within 2 working days. Delivery takes 1 to 3 days." },
          ],
        }
```

**Explanation:** another question, the same search: the section about the costs is the first source.

## How to work on a ticket

1. **Reproduce it.** `npm run try:work:1` asks the question and prints the sources and the answer. You see the same wrong answer as the customer.
2. **Find the cause.** Follow the question through the code and print what each step gives.
3. **Fix it, then prove it.** `npm run test:work:1` must pass, and `try:work:1` must show the right answer.
4. **Don't break the rest.** `npm run test:work` runs the tests of every ticket. The tests of other tickets may fail until you do them, but no test that passed before may fail now.

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:1` (or open `src/real-work/task1/try.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and the OUTPUT your code gives now. For another example, add its number: `npm run try:work:1 2`.

**With a real model:** add `real` at the end: `npm run try:work:1 real`. The model on your computer (Ollama) answers instead of the fake one, so OUTPUT can differ from the example. The first line shows which model answers; without Ollama it is the fake one. Reproduce the ticket with the fake model first: it always shows the same bug.
