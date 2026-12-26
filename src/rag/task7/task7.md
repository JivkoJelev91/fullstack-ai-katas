# Order the Chunks Again

**Task ID:** RAG-007 · **File:** `src/rag/task7/task7.ts` · **Tests:** `npm run test:rag:7` · **Try:** F5 or `npm run try:rag:7`

## REQUIREMENT

The search is fast but not exact: the best chunk can be in 5th place. So you take more chunks than you need, and a second model, a **reranker**, reads the question together with every chunk and says how well they match. You keep only the best ones for the answer.

Write `rerank(question, chunks, score, keep)`:

- Ask `score` for every chunk.
- Return the `keep` chunks with the highest scores, the highest first. Fewer chunks than `keep` → return all of them.
- Two chunks with the same score stay in the order of `chunks`.

## What you get

- `question`: what the user asks.
- `chunks`: the texts the search found, in its order.
- `score`: the reranker, ready. `await score(question, chunk)` gives a number from 0 (nothing in common) to 1 (exactly about the question). It reads one chunk at a time. For a question or a chunk it doesn't know it throws `score got: ...`, so you see what you sent.
- `keep`: how many chunks to return.

In all examples:

```text
chunks = ["Phone cases and colours", "Return a broken phone in 30 days", "How to charge your phone"]
```

## Example 1

```text
INPUT:  question = "My phone is broken. What now?"
        score    = gives 0.2, 0.9, 0.4   (for the three chunks, in their order)
        keep     = 2
OUTPUT: ["Return a broken phone in 30 days", "How to charge your phone"]
```

**Explanation:** 0.9 and 0.4 are the two highest scores. The search had the best chunk in 2nd place; now it is first.

## Example 2

```text
INPUT:  question = "The battery is empty"
        score    = gives 0.1, 0.3, 0.8
        keep     = 1
OUTPUT: ["How to charge your phone"]
```

**Explanation:** the last chunk of the search is the best one. Without the reranker, `keep = 1` would give the phone cases.

## Example 3

```text
INPUT:  question = "Tell me about phones"
        score    = gives 0.5, 0.1, 0.5
        keep     = 2
OUTPUT: ["Phone cases and colours", "How to charge your phone"]
```

**Explanation:** both have 0.5, so they stay in the order of `chunks`.

## Example 4

```text
INPUT:  question = "My phone is broken. What now?"
        score    = gives 0.2, 0.9, 0.4
        keep     = 10
OUTPUT: ["Return a broken phone in 30 days", "How to charge your phone", "Phone cases and colours"]
```

**Explanation:** there are only 3 chunks, so all of them come back, in the new order.

## Example 5

```text
INPUT:  question = "My phone is broken. What now?"
        chunks   = []
        keep     = 2
OUTPUT: []
```

**Explanation:** the search found nothing, so there is nothing to order.

## See your logs

Put `console.log` anywhere in `task7.ts`, then run `npm run try:rag:7` (or open `task7.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:rag:7 2`.
