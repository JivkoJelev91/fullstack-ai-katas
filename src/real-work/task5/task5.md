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

Change `llm-client.ts`, and for the last rule `assistant.ts`:

1. A `529` error is retried like `429`, `500`, `502` and `503`, with the same waits (500 ms, then 1000 ms).
2. The main model still fails with one of these errors after all retries, and `backupModel` is given → call the model **once** more, with the same request but `model: backupModel`, and return that answer. If this call fails too, throw its error.
3. There is no `backupModel` → throw the last error, as before.
4. Any other error, like `400`, is thrown at once: no retry and no backup model.
5. `answerQuestion` uses `claude-sonnet-5-5` as its backup model.

In the examples a fake provider does what the plan says, call by call: `529` means that this call throws `LLMProviderError("Overloaded", 529)`, a text means that the model answers it. The last one repeats. The provider adds to every answer and error which call it was and how long your code waited before it, so you see it in OUTPUT. OUTPUT is the `text` of the answer.

## Example 1

```text
INPUT:  claude-haiku-5-5  = 529, 529, 529
        claude-sonnet-5-5 = "You have 30 days."
        retries           = 2
        backupModel       = "claude-sonnet-5-5"
OUTPUT: "You have 30 days. (claude-sonnet-5-5, call 4, waits 500 + 1000 ms)"
```

**Explanation:** the first call and the 2 retries fail, so the backup model gets the fourth call.

## Example 2

```text
INPUT:  claude-haiku-5-5  = 529, "You have 30 days."
        claude-sonnet-5-5 = "the backup model was called"
        retries           = 2
        backupModel       = "claude-sonnet-5-5"
OUTPUT: "You have 30 days. (claude-haiku-5-5, call 2, waits 500 ms)"
```

**Explanation:** the first retry works, so the backup model isn't needed.

## Example 3

```text
INPUT:  claude-haiku-5-5  = 529
        retries           = 2
        backupModel       = not given
OUTPUT: throws LLMProviderError("Overloaded (call 3, waits 500 + 1000 ms)", 529)
```

**Explanation:** 3 calls fail and there is no backup model, so the last error is thrown.

## Example 4

```text
INPUT:  claude-haiku-5-5  = 529
        claude-sonnet-5-5 = 503, "too late"
        retries           = 2
        backupModel       = "claude-sonnet-5-5"
OUTPUT: throws LLMProviderError("Unavailable (call 4, waits 500 + 1000 ms)", 503)
```

**Explanation:** the backup model is called only once, and its error is thrown.

## Example 5

```text
INPUT:  claude-haiku-5-5  = 529, 400
        claude-sonnet-5-5 = "the backup model was called"
        retries           = 2
        backupModel       = "claude-sonnet-5-5"
OUTPUT: throws LLMProviderError("Bad request (call 2, waits 500 ms)", 400)
```

**Explanation:** the `529` is retried. The `400` says that the request itself is wrong, so another try or another model won't help.

## Example 6

```text
INPUT:  answerQuestion("How many days do I have to return an item?", llm)
        claude-haiku-5-5  = 529
        claude-sonnet-5-5 = "You have 30 days."
OUTPUT: "You have 30 days. (claude-sonnet-5-5, call 4)"
```

**Explanation:** OUTPUT is the `answer`. Here the waits are real, about 1.5 seconds, so the provider doesn't count them.

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:5` (or open `src/real-work/task5/try.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and the OUTPUT your code gives now. For another example, add its number: `npm run try:work:5 2`.
