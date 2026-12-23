# Split a Text into Chunks

**Task ID:** BASIC-009 · **File:** `src/ai-basics/task9/task9.ts` · **Tests:** `npm run test:basics:9` · **Try:** F5 or `npm run try:basics:9`

## REQUIREMENT

Before search, a long document is split into chunks. Write `splitText(text, size, overlap)`: every chunk has `size` words, every next chunk starts with the last `overlap` words of the previous one, and you stop after the chunk that reaches the end. Words are separated by one space; the text is never empty; `overlap` < `size`.

## Example 1

```text
INPUT:  text = "a b c d e f", size = 3, overlap = 1
OUTPUT: ["a b c", "c d e", "e f"]
```

**Explanation:** `a b c`, then from `c`: `c d e`, then from `e`: only `e f` is left. It reaches the end, so stop.

## Example 2

```text
INPUT:  text = "a b c d", size = 2, overlap = 0
OUTPUT: ["a b", "c d"]
```

**Explanation:** no overlap: each chunk starts right after the previous one.

## Example 3

```text
INPUT:  text = "a b c d e", size = 3, overlap = 1
OUTPUT: ["a b c", "c d e"]
```

**Explanation:** `c d e` already reaches the end, so there is no chunk `e`.

## Example 4

```text
INPUT:  text = "a b", size = 5, overlap = 1
OUTPUT: ["a b"]
```

**Explanation:** the whole text fits in one chunk.

## Example 5

```text
INPUT:  text = "a b c d e f g", size = 4, overlap = 2
OUTPUT: ["a b c d", "c d e f", "e f g"]
```

**Explanation:** with `overlap = 2` every next chunk starts with the last 2 words of the previous one: `c d`, then `e f`.

## See your logs

Put `console.log` anywhere in `task9.ts`, then run `npm run try:basics:9` (or open `task9.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:basics:9 2`.
