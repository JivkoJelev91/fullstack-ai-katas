# Collect a Stream

**Task ID:** BASIC-006 · **File:** `src/ai-basics/task6/task6.ts` · **Tests:** `npm run test:basics:6` · **Try:** F5 or `npm run try:basics:6`

## REQUIREMENT

A model sends its answer in small pieces while it writes, and a chat app shows the text so far after every piece. Write `collectStream(pieces)`: return an array with the text so far after every piece, one item per piece (an empty piece `""` still gets its item). The pieces come one by one, so read them with `for await`.

## Example 1

```text
INPUT:  pieces = "Hel", "lo", "!"
OUTPUT: ["Hel", "Hello", "Hello!"]
```

**Explanation:** the text so far starts as `""`. Each piece is added to it, then the text so far goes into the array:

| piece | text so far |
|---|---|
| `"Hel"` | `"Hel"` |
| `"lo"` | `"Hello"` |
| `"!"` | `"Hello!"` |

These are the three things the chat screen shows, one after another.

## Example 2

```text
INPUT:  pieces = "a", "", "b"
OUTPUT: ["a", "a", "ab"]
```

**Explanation:** the empty piece adds nothing to the text, but it still gets its item.

## Example 3

```text
INPUT:  pieces = (none, the stream ends at once)
OUTPUT: []
```

**Explanation:** nothing came, so the array is empty.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:basics:6` (or open `task6.ts` and press **F5**). It calls `collectStream` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:6 2`.
