# WORK-007: Which model for the classifier?

**Task ID:** WORK-007 · **Code:** `src/real-work/shop-assistant/model-choice.ts` · **Tests:** `npm run test:work:7` · **Repro:** `npm run try:work:7`

> **From:** Viktor, tech lead · **Priority:** medium
>
> The classifier will soon sort 50 000 tickets a day. We ran the eval on 200 tickets with every model we could use, and with Haiku and the new prompt v2 (`evals/model-results.ts`). Pick one, and write down why, so that in half a year nobody has to ask again. Support needs at least 90% right, and the ticket form waits for the answer, so 95% of the answers must come in under 1 second.

This ticket has no bug. It is a decision with numbers, and a short note about it. Both are a normal part of the work.

## The numbers

```
model                          accuracy   p95 ms   $ per 1000
claude-haiku-5-5                 0.88       300      0.03
claude-haiku-5-5 + prompt v2     0.91       320      0.03
claude-haiku-4-5                 0.90       600      0.33
claude-sonnet-5-5                0.95       900      0.65
claude-opus-5-5                  0.97      2600      1.30
```

The prices are made up for the exercise. In real work you take them from the provider's price list.

## REQUIREMENT (done when)

`p95` means: 95% of the answers came faster than this. Write `pickModel(results, needs)` in `model-choice.ts`: return one item of `results`, or `null`.

1. A model is good enough when its `accuracy` is at least `needs.minAccuracy` and its `p95Ms` is at most `needs.maxP95Ms`.
2. Of the models that are good enough return the **cheapest** (the smallest `costPer1k`). If two cost the same, return the more accurate one.
3. No model is good enough → return `null`.
4. **The note.** Write `src/real-work/task7/decision.md` with four short parts: *Context* (what the classifier does and the two needs), *Options* (the table), *Decision* (the model and its cost for 50 000 tickets a day), *Consequences* (what we give up, and when to look at it again). There is no test for it: it is the part a tech lead reads.

## Example 1

```text
INPUT:  results = [ { model: "claude-haiku-5-5", accuracy: 0.88, p95Ms: 300, costPer1k: 0.03 },
                    { model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 },
                    { model: "claude-haiku-4-5", accuracy: 0.9, p95Ms: 600, costPer1k: 0.33 },
                    { model: "claude-sonnet-5-5", accuracy: 0.95, p95Ms: 900, costPer1k: 0.65 },
                    { model: "claude-opus-5-5", accuracy: 0.97, p95Ms: 2600, costPer1k: 1.3 } ]
        needs   = { minAccuracy: 0.9, maxP95Ms: 1000 }
OUTPUT: { model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 }
```

**Explanation:** these are the needs of the ticket. Haiku with prompt v2, Haiku 4.5 and Sonnet are good enough, and the first one is the cheapest.

## Example 2

```text
INPUT:  results = [ { model: "claude-haiku-5-5", accuracy: 0.88, p95Ms: 300, costPer1k: 0.03 },
                    { model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 },
                    { model: "claude-haiku-4-5", accuracy: 0.9, p95Ms: 600, costPer1k: 0.33 },
                    { model: "claude-sonnet-5-5", accuracy: 0.95, p95Ms: 900, costPer1k: 0.65 },
                    { model: "claude-opus-5-5", accuracy: 0.97, p95Ms: 2600, costPer1k: 1.3 } ]
        needs   = { minAccuracy: 0.8, maxP95Ms: 3000 }
OUTPUT: { model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 }
```

**Explanation:** all five are good enough. Two of them cost 0.03, and the one with prompt v2 is more accurate.

## Example 3

```text
INPUT:  results = [ { model: "claude-haiku-5-5", accuracy: 0.88, p95Ms: 300, costPer1k: 0.03 },
                    { model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 },
                    { model: "claude-haiku-4-5", accuracy: 0.9, p95Ms: 600, costPer1k: 0.33 },
                    { model: "claude-sonnet-5-5", accuracy: 0.95, p95Ms: 900, costPer1k: 0.65 },
                    { model: "claude-opus-5-5", accuracy: 0.97, p95Ms: 2600, costPer1k: 1.3 } ]
        needs   = { minAccuracy: 0.94, maxP95Ms: 3000 }
OUTPUT: { model: "claude-sonnet-5-5", accuracy: 0.95, p95Ms: 900, costPer1k: 0.65 }
```

**Explanation:** Sonnet and Opus are accurate enough, and Sonnet is cheaper.

## Example 4

```text
INPUT:  results = [ { model: "claude-haiku-5-5", accuracy: 0.88, p95Ms: 300, costPer1k: 0.03 },
                    { model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 },
                    { model: "claude-haiku-4-5", accuracy: 0.9, p95Ms: 600, costPer1k: 0.33 },
                    { model: "claude-sonnet-5-5", accuracy: 0.95, p95Ms: 900, costPer1k: 0.65 },
                    { model: "claude-opus-5-5", accuracy: 0.97, p95Ms: 2600, costPer1k: 1.3 } ]
        needs   = { minAccuracy: 0.85, maxP95Ms: 310 }
OUTPUT: { model: "claude-haiku-5-5", accuracy: 0.88, p95Ms: 300, costPer1k: 0.03 }
```

**Explanation:** only Haiku without the new prompt is under 310 ms.

## Example 5

```text
INPUT:  results = [ { model: "claude-haiku-5-5", accuracy: 0.88, p95Ms: 300, costPer1k: 0.03 },
                    { model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 },
                    { model: "claude-haiku-4-5", accuracy: 0.9, p95Ms: 600, costPer1k: 0.33 },
                    { model: "claude-sonnet-5-5", accuracy: 0.95, p95Ms: 900, costPer1k: 0.65 },
                    { model: "claude-opus-5-5", accuracy: 0.97, p95Ms: 2600, costPer1k: 1.3 } ]
        needs   = { minAccuracy: 0.97, maxP95Ms: 2600 }
OUTPUT: { model: "claude-opus-5-5", accuracy: 0.97, p95Ms: 2600, costPer1k: 1.3 }
```

**Explanation:** exactly at both limits is good enough.

## Example 6

```text
INPUT:  results = [ { model: "claude-haiku-5-5", accuracy: 0.88, p95Ms: 300, costPer1k: 0.03 },
                    { model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 },
                    { model: "claude-haiku-4-5", accuracy: 0.9, p95Ms: 600, costPer1k: 0.33 },
                    { model: "claude-sonnet-5-5", accuracy: 0.95, p95Ms: 900, costPer1k: 0.65 },
                    { model: "claude-opus-5-5", accuracy: 0.97, p95Ms: 2600, costPer1k: 1.3 } ]
        needs   = { minAccuracy: 0.96, maxP95Ms: 1000 }
OUTPUT: null
```

**Explanation:** only Opus is accurate enough, and it is too slow.

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:7` (or open `src/real-work/task7/try.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and the OUTPUT your code gives now. For another example, add its number: `npm run try:work:7 2`.
