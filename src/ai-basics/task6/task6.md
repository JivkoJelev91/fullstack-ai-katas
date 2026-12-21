# Collect a Stream

**Task ID:** BASIC-006 · **File:** `src/ai-basics/task6/task6.ts` · **Tests:** `npm run test:basics:6` · **Try:** F5 or `npm run try:basics:6`

## REQUIREMENT

A model sends its answer in small pieces while it writes. Write `collectStream(pieces, onText)`: after every piece, call `onText` with all the text so far (an empty piece `""` still gets its call), and at the end return the whole text. The pieces come one by one, so read them with `for await`.

## Example 1

```text
INPUT:  pieces = "Hel", "lo", "!"
OUTPUT: "Hello!"
```

**Explanation:** `onText` is called 3 times: `"Hel"`, `"Hello"`, `"Hello!"`.

## Example 2

```text
INPUT:  pieces = "a", "", "b"
OUTPUT: "ab"
```

**Explanation:** `onText` gets `"a"`, `"a"`, `"ab"`: the empty piece adds nothing but still gets its call.

## Example 3

```text
INPUT:  no pieces
OUTPUT: ""
```

**Explanation:** nothing came, so `onText` is never called.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:basics:6` (or open `task6.ts` and press **F5**). It calls `collectStream` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:6 2`.
