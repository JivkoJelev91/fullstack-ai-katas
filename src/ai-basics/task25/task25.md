# Stop When Nobody Listens

**Task ID:** BASIC-025 · **File:** `src/ai-basics/task25/task25.ts` · **Tests:** `npm run test:basics:25` · **Try:** F5 or `npm run try:basics:25`

## REQUIREMENT

When the user closes the tab, the model keeps writing and you keep paying, so stop reading. Write `relay(pieces, send, signal)`: read the pieces one by one; before each one check `signal.aborted`. `true` → don't send it, leave the loop (that closes the stream) and return `"stopped"`. Otherwise `send(piece)`. All pieces sent → `"done"`.

## Example 1

```text
INPUT:  pieces = "Hel", "lo", " wor", "ld"; the user leaves while "lo" is sent
OUTPUT: "stopped"
```

**Explanation:** `send("Hel")`, `send("lo")`; before `" wor"` `signal.aborted` is `true`, so stop.

## Example 2

```text
INPUT:  pieces = "Hel", "lo", " wor", "ld"; the user stays
OUTPUT: "done"
```

**Explanation:** all 4 pieces are sent.

## Example 3

```text
INPUT:  pieces = "a", "b"; the user already left
OUTPUT: "stopped"
```

**Explanation:** nothing is sent.

## Example 4

```text
INPUT:  no pieces; the user stays
OUTPUT: "done"
```

## See your logs

Put `console.log` anywhere in `task25.ts`, then run `npm run try:basics:25` (or open `task25.ts` and press **F5**). It calls `relay` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:25 2`.
