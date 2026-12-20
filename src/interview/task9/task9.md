# Mock Interview: The Model Bill

**Task ID:** INT-009 · **File:** `src/interview/task9/task9.ts` · **Tests:** `npm run test:interview:9`

## REQUIREMENT

Set a timer for 45 minutes and talk out loud, in English. Do part 1, run the tests, then go on. Write `bill(users, models, requests)`: return `{ name, total }` for every user in the order of `users`.

1. One request costs `tokens * price` of its model.
2. The same request can be saved twice: count every `id` once.
3. Every user has `freeTokens`: their first tokens are free, in the order of `requests`.

## Example 1

```text
INPUT:  users    = Ana (u1, 5 free tokens), Boris (u2, 0 free tokens)
        models   = claude-haiku-5-5 price 1, claude-opus-5-5 price 10
        requests = r1 u1 haiku 3 tokens, r2 u1 opus 4 tokens, r2 u1 opus 4 tokens (saved twice), r3 u2 haiku 7 tokens
OUTPUT: [ { name: "Ana", total: 20 }, { name: "Boris", total: 7 } ]
```

**Explanation:** r2 counts once. Ana: r1 uses 3 free tokens, r2 uses the last 2, so she pays 2 × 10 = 20. Boris: 7 × 1.
