# WORK-005: Incident: the provider is overloaded

**Task ID:** WORK-005 · **Code:** `src/real-work/shop-assistant/llm-client.ts` · **Tests:** `npm run test:work:5` · **Repro:** `npm run try:work:5`

> **From:** on-call alert · **Priority:** urgent
>
> 18:02–18:40: 31% of the questions to the assistant ended with an error. The provider's status page says "claude-haiku-5-5: elevated errors (529 overloaded)". The backup model `claude-sonnet-5-5` was fine all the time.

## What we know

From the logs of one failed question:

```
18:05:11  llm  claude-haiku-5-5  → 529 Overloaded
18:05:11  answerQuestion failed: LLMProviderError 529
```

There was no second try and nobody used the backup model. `ReliableOptions.backupModel` exists, but the comment says "Not used yet".

## REQUIREMENT (done when)

1. A `529` error is retried like `429`, `500`, `502` and `503`, with the same waits (500 ms, then 1000 ms, …).
2. When the main model still fails with one of these errors after all retries, and `backupModel` is set, `completeReliably` calls the model **once** more with the same request and `model: backupModel`, and returns that answer. If that call fails too, its error is thrown.
3. Without `backupModel` the last error is thrown, as before.
4. An error that is not worth a retry (for example `400`, or an error that is not an `LLMProviderError`) is thrown at once: no retry and no backup model.
5. `answerQuestion` uses `claude-sonnet-5-5` as its backup model.

## Example 1

```text
INPUT:  retries = 2, backupModel = "claude-sonnet-5-5"
        claude-haiku-5-5 → 529, 529, 529; claude-sonnet-5-5 → "You have 30 days."
OUTPUT: "You have 30 days."
```

**Explanation:** 4 calls, waits 500 then 1000; after the retries the backup model is called once.

## Example 2

```text
INPUT:  retries = 2, no backupModel, claude-haiku-5-5 → 529 every time
OUTPUT: throws LLMProviderError("Overloaded", 529)   (the 3rd one)
```

## Example 3

```text
INPUT:  backupModel = "claude-sonnet-5-5", claude-haiku-5-5 → LLMProviderError("Bad request", 400)
OUTPUT: throws LLMProviderError("Bad request", 400)
```

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:5` (or open `src/real-work/task5/try.ts` and press **F5**). It runs the repro once and shows your `console.log`.
