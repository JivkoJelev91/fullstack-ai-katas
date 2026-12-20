# May It Run

**Task ID:** AGENT-002 · **File:** `src/agents/task2/task2.ts` · **Tests:** `npm run test:agents:2`

## REQUIREMENT

Before a tool runs, check if this user may use it. Write `checkTool(userRights, tool, approved)`, checking in this order: the user doesn't have the tool's `right` → `"denied"`; the tool is `dangerous` and not `approved` → `"ask"` (a person must approve); otherwise `"run"`.

## Example 1

```text
INPUT:  userRights = ["read"], tool = { right: "read", dangerous: false }, approved = false
OUTPUT: "run"
```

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

## Example 4

```text
INPUT:  userRights = ["delete"], tool = { right: "delete", dangerous: true }, approved = true
OUTPUT: "run"
```
