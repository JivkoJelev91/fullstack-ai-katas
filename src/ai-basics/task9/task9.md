# Split a Text into Chunks

**Task ID:** BASIC-009 · **File:** `src/ai-basics/task9/task9.ts` · **Tests:** `npm run test:basics:9` · **Try:** F5 or `npm run try:basics:9`

## REQUIREMENT

Write `splitText(text, size, overlap)`. Before search, a long document is split into small pieces (chunks) of `size` words. Every next chunk starts with the last `overlap` words of the previous one, so a sentence cut in the middle is still whole in one of them. Stop after the chunk that reaches the end of the text.

The words are separated by one space. The text is never empty, and `overlap` is always smaller than `size`.

## INPUT

`text`: the words. `size`: words per chunk. `overlap`: how many words a chunk repeats from the one before it.

## OUTPUT

A list of chunks, each one its words joined by one space.

## EXPLANATION

### Example 1

```text
INPUT:  text = "a b c d e f", size = 3, overlap = 1
OUTPUT: ["a b c", "c d e", "e f"]
```

The first chunk is 3 words: `a b c`. The next starts with the last 1 word of it, `c`, and takes 3 words: `c d e`. The next starts with `e`: only `e f` is left, so the last chunk has 2 words. It reaches the end, so it stops.

### Example 2

```text
INPUT:  text = "a b c d", size = 2, overlap = 0
OUTPUT: ["a b", "c d"]
```

No overlap: every chunk starts right after the previous one.

### Example 3

```text
INPUT:  text = "a b", size = 5, overlap = 1
OUTPUT: ["a b"]
```

The whole text fits in one chunk, so there is only one.

## See your logs

Open `task9.ts` and press **F5**. It calls `splitText` once, with Example 1, and shows only your `console.log`.
