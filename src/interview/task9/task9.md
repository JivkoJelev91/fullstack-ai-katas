# Mock Interview: The Model Bill

**Task ID:** INT-009 · **Level:** 2 · **File:** `src/interview/task9/task9.ts` · **Tests:** `npm run test:interview:9`

Set a timer for 45 minutes and talk out loud, in English. Do part 1, run the tests, then go on. In a real interview you also get the next part only after the first one works.

## bill(users, models, requests)

**PART 1:** Return what every user pays, in the order of `users`. One request costs `tokens * price` of its model.

**PART 2:** Sometimes the same request is saved twice. Count every request `id` only once.

**PART 3:** Every user has `freeTokens`. Their first tokens are free, in the order of `requests`.

**INPUT:**

```
users:    Ana (u1, 5 free tokens), Boris (u2, 0 free tokens)
models:   claude-haiku-5-5 price 1, claude-opus-5-5 price 10
requests: r1 u1 claude-haiku-5-5 3 tokens
          r2 u1 claude-opus-5-5   4 tokens
          r2 u1 claude-opus-5-5   4 tokens      saved twice
          r3 u2 claude-haiku-5-5 7 tokens
```

**OUTPUT:**

```
[{ name: "Ana", total: 20 }, { name: "Boris", total: 7 }]
```

Ana has 5 free tokens. `r1` uses 3 of them. `r2` uses the last 2, so she pays for 2 tokens: `2 * 10 = 20`.
