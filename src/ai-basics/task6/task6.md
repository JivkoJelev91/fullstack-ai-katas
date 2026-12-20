# Collect a Stream

**Task ID:** BASIC-006 · **File:** `src/ai-basics/task6/task6.ts` · **Tests:** `npm run test:basics:6` · **Try:** `npm run try:basics:6`

## REQUIREMENT

Write `collectStream(pieces, onText)`. A model sends its answer in small pieces while it writes. After every piece, call `onText` with all the text so far; an empty piece `""` still gets its call. At the end, return the whole text. The pieces come one by one, so they are read with `for await`, not `for`.

## INPUT

`pieces`: the pieces of text, one by one. `onText`: a function you call to show the text so far.

## OUTPUT

One string: the whole text. (`onText` is called along the way, but that is not the OUTPUT.)

## EXPLANATION

Each example is one call of `collectStream`.

### Example 1

```text
INPUT:  pieces = "Hel", "lo", "!"
OUTPUT: "Hello!"
```

`onText` is called 3 times: `onText("Hel")`, `onText("Hello")`, `onText("Hello!")`.

### Example 2

```text
INPUT:  pieces = "a", "", "b"
OUTPUT: "ab"
```

`onText` is called 3 times: `onText("a")`, `onText("a")`, `onText("ab")`. The empty piece adds nothing, but it is still a piece, so `onText` gets the same `"a"` again.

### Example 3

```text
INPUT:  no pieces
OUTPUT: ""
```

Nothing came, so the text is empty and `onText` is never called.
