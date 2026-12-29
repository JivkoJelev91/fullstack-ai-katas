# WORK-004: Tickets end up in "other"

**Task ID:** WORK-004 · **Code:** `src/real-work/shop-assistant/classifier.ts` · **Tests:** `npm run test:work:4` · **Repro:** `npm run try:work:4`

> **From:** Mira, support lead · **Priority:** high
>
> Since last Wednesday almost every new ticket lands in the queue "other" and nobody looks there. Before that the sorting was fine. What changed?

## What we know

On Wednesday (2026-12-10) there was a release "v2" with a new classifier prompt and a simpler `parseCategory`. The eval with 20 real tickets is in `evals/classifier-cases.ts`. Every case has the model's real answer (`modelOutput`) and the right category, checked by a person. `try:work:4` runs it:

```
eval: 8/20 right
```

Before v2 it was 19/20.

## REQUIREMENT (done when)

Change `parseCategory(text)` in `classifier.ts`. `text` is what the model answered.

1. These differences don't matter: upper or lower case, spaces and new lines at the ends, one dot at the end, and the word `Category:` in front.
2. What is left is exactly one of the four categories (`billing`, `shipping`, `returns`, `other`) → return it. Anything else → return `"other"`.
3. The eval gives **19** right of 20. The one case that stays wrong is the model's mistake, not the parser's. Write in a comment next to it in `classifier-cases.ts` why `parseCategory` can't fix it, and don't change the recorded data. (There is no test for the comment.)

`texts` means one call for each text; OUTPUT is what every call returned, in order.

## Example 1: `parseCategory`

```text
INPUT:  text = "Category: billing"
OUTPUT: "billing"
```

**Explanation:** `Category:` in front doesn't matter.

## Example 2: `parseCategory`

```text
INPUT:  texts = ["SHIPPING", " returns \n", "Billing."]
OUTPUT: ["shipping", "returns", "billing"]
```

**Explanation:** upper case, a space and a new line at the ends, a dot at the end.

## Example 3: `parseCategory`

```text
INPUT:  texts = ["Returns.", "I am not sure", "", "not billing"]
OUTPUT: ["returns", "other", "other", "other"]
```

**Explanation:** the last three are not exactly one of the categories.

## Example 4: `classify`

```text
THE MODEL answers: "Category: Returns.\n"

INPUT:  question = "How do I send back the shoes?"
OUTPUT: "returns"
```

**Explanation:** all the differences together. `classify` asks the model and gives its answer to `parseCategory`.

## Example 5: `classifierScore`

```text
INPUT:  file = "evals/classifier-cases.ts"
OUTPUT: 19
```

**Explanation:** this is the eval with the 20 real tickets, run with your `parseCategory`. 19 of the 20 tickets get the right category. Before the fix it was 8.

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:4` (or open `src/real-work/task4/try.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and the OUTPUT your code gives now. For another example, add its number: `npm run try:work:4 2`.
