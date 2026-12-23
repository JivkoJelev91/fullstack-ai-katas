# May It Run

**Task ID:** AGENT-002 · **File:** `src/agents/task2/task2.ts` · **Tests:** `npm run test:agents:2` · **Try:** F5 or `npm run try:agents:2`

## REQUIREMENT

Before a tool runs, check if this user may use it. Write `checkTool(userRights, tool, approved)`. `userRights` are the rights of the user, `tool.right` is the right the tool needs, `tool.dangerous` says if a person must approve it first, and `approved` says if a person already did. Check in this order:

1. `userRights` doesn't have `tool.right` → `"denied"`.
2. The tool is `dangerous` and not `approved` → `"ask"` (ask a person to approve).
3. Otherwise → `"run"`.

## Example 1

```text
INPUT:  userRights = ["read"], tool = { right: "read", dangerous: false }, approved = false
OUTPUT: "run"
```

**Explanation:** the user has "read", and the tool is not dangerous.

## Example 2

```text
INPUT:  userRights = ["read"], tool = { right: "delete", dangerous: true }, approved = true
OUTPUT: "denied"
```

**Explanation:** rights are checked first: approval doesn't help without the right.

## Example 3

```text
INPUT:  userRights = ["delete"], tool = { right: "delete", dangerous: true }, approved = false
OUTPUT: "ask"
```

**Explanation:** the right is there, but a dangerous tool needs a person first.

## Example 4

```text
INPUT:  userRights = ["delete"], tool = { right: "delete", dangerous: true }, approved = true
OUTPUT: "run"
```

**Explanation:** the right is there and a person approved.

## Example 5

```text
INPUT:  userRights = ["write"], tool = { right: "delete", dangerous: true }, approved = false
OUTPUT: "denied"
```

**Explanation:** the tool is dangerous and not approved, but the right is checked first: without "delete" it is "denied", not "ask".

## Example 6

```text
INPUT:  userRights = ["read", "delete"], tool = { right: "read", dangerous: false }, approved = false
OUTPUT: "run"
```

**Explanation:** a safe tool needs no approval.

## See your logs

Put `console.log` anywhere in `task2.ts`, then run `npm run try:agents:2` (or open `task2.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:agents:2 2`.
