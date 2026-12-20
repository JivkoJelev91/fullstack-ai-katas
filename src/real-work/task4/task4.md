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

1. `parseCategory(text)` finds the category in the model's answer whatever its case, spaces, new lines, a dot at the end or a `Category:` in front: `"Shipping"`, `" returns "`, `"Billing."`, `"Category: billing"` and `"SHIPPING"` all give their category.
2. An answer that is none of the four categories is still `"other"`: `"I am not sure"` → `"other"`, `""` → `"other"`.
3. The eval gives **19/20**. The one case that stays wrong is the model's mistake, not the parser's: write in a comment next to it in `classifier-cases.ts` why it can't be fixed in `parseCategory`, and don't change the recorded data.
4. `classify(llm, ticket)` returns what `parseCategory` makes of the model's answer.

## Example 1

```text
INPUT:  parseCategory("Category: billing")   (or "Shipping", " returns ", "Billing.", "SHIPPING")
OUTPUT: "billing"   (each gives its own category)
```

## Example 2

```text
INPUT:  parseCategory("I am not sure")   (or "")
OUTPUT: "other"
```

## Example 3

```text
INPUT:  the eval in evals/classifier-cases.ts
OUTPUT: 19/20
```

**Explanation:** the one wrong case is the model's mistake, not the parser's.

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:4` (or open `src/real-work/task4/try.ts` and press **F5**). It runs the repro once and shows your `console.log`.
