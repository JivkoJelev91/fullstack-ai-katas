# Mock Interview: The Model Bill

**Task ID:** INT-009 · **File:** `src/interview/task9/task9.ts` · **Tests:** `npm run test:interview:9` · **Try:** F5 or `npm run try:interview:9`

## REQUIREMENT

A real interview task often grows: you finish one part, then you get the next. Set a timer for 45 minutes and talk out loud, in English. Do part 1 and run test 1, then go on with part 2, and so on.

Write `bill(users, models, requests)`: return `{ name, total }` for every user, in the order of `users`. `total` is what the user pays for all their requests to the models; a user without requests pays 0.

1. **Part 1, the price.** One request costs its `tokens` × the `price` of its model (the price of one token).
2. **Part 2, saved twice.** By mistake the same request can be in `requests` more than once, with the same `id`. Count every `id` once.
3. **Part 3, free tokens.** The first `freeTokens` tokens of every user are free, in the order of `requests`. If only a part of a request is free, the user pays for the rest of its tokens.

## Example 1

```text
INPUT:  users    = [
                     { id: "u1", name: "Ana", freeTokens: 0 },
                     { id: "u2", name: "Boris", freeTokens: 0 },
                     { id: "u3", name: "Vera", freeTokens: 0 },
                   ]
        models   = [
                     { id: "small", price: 1 },
                     { id: "big", price: 10 },
                   ]
        requests = [
                     { id: "r1", userId: "u1", modelId: "small", tokens: 3 },
                     { id: "r2", userId: "u1", modelId: "big", tokens: 4 },
                     { id: "r3", userId: "u2", modelId: "small", tokens: 7 },
                   ]
OUTPUT: [{ name: "Ana", total: 43 }, { name: "Boris", total: 7 }, { name: "Vera", total: 0 }]
```

**Explanation:** part 1. Ana pays 3 × 1 + 4 × 10 = 43, Boris pays 7 × 1. Vera has no requests.

## Example 2

```text
INPUT:  users    = [
                     { id: "u1", name: "Ana", freeTokens: 0 },
                     { id: "u2", name: "Boris", freeTokens: 0 },
                   ]
        models   = [
                     { id: "small", price: 1 },
                     { id: "big", price: 10 },
                   ]
        requests = [
                     { id: "r1", userId: "u1", modelId: "big", tokens: 2 },
                     { id: "r2", userId: "u2", modelId: "small", tokens: 9 },
                     { id: "r1", userId: "u1", modelId: "big", tokens: 2 },
                     { id: "r3", userId: "u1", modelId: "big", tokens: 2 },
                   ]
OUTPUT: [{ name: "Ana", total: 40 }, { name: "Boris", total: 9 }]
```

**Explanation:** part 2. r1 is there twice and counts once. r3 looks the same, but it has another `id`, so it counts: 2 × 10 + 2 × 10 = 40.

## Example 3

```text
INPUT:  users    = [
                     { id: "u1", name: "Ana", freeTokens: 5 },
                     { id: "u2", name: "Boris", freeTokens: 2 },
                   ]
        models   = [
                     { id: "small", price: 1 },
                     { id: "big", price: 10 },
                   ]
        requests = [
                     { id: "r1", userId: "u1", modelId: "small", tokens: 3 },
                     { id: "r2", userId: "u1", modelId: "big", tokens: 4 },
                     { id: "r3", userId: "u2", modelId: "small", tokens: 8 },
                   ]
OUTPUT: [{ name: "Ana", total: 20 }, { name: "Boris", total: 6 }]
```

**Explanation:** part 3. Ana has 5 free tokens: r1 takes 3 of them, r2 takes the last 2, so she pays for the other 2 tokens of r2: 2 × 10. Boris pays for 8 − 2 = 6 tokens.

## Example 4

```text
INPUT:  users    = [
                     { id: "u1", name: "Ana", freeTokens: 6 },
                     { id: "u2", name: "Boris", freeTokens: 100 },
                   ]
        models   = [
                     { id: "small", price: 1 },
                     { id: "big", price: 10 },
                   ]
        requests = [
                     { id: "r1", userId: "u1", modelId: "small", tokens: 4 },
                     { id: "r1", userId: "u1", modelId: "small", tokens: 4 },
                     { id: "r2", userId: "u2", modelId: "big", tokens: 5 },
                     { id: "r3", userId: "u1", modelId: "big", tokens: 3 },
                   ]
OUTPUT: [{ name: "Ana", total: 10 }, { name: "Boris", total: 0 }]
```

**Explanation:** all parts together. The second r1 counts for nothing, so it takes no free tokens. Ana has 2 left for r3 and pays for 1 token: 10. Boris has more free tokens than he uses, so he pays 0.

## See your logs

Put `console.log` anywhere in `task9.ts`, then run `npm run try:interview:9` (or open `task9.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:interview:9 2`.
