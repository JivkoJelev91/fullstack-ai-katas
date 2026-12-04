# May It Run

**Task ID:** AGENT-002 · **Level:** 1 · **File:** `src/agents/task2/task2.ts` · **Tests:** `npm run test:agents:2`

The model asks for a tool. Before it runs, your code checks if this user may use it.

## checkTool(userRights, tool, approved)

**REQUIREMENT:** Check in this order:

1. If the user doesn't have the tool's `right`, return `"denied"`.
2. If the tool is `dangerous` and it is not `approved`, return `"ask"` (a person must approve it).
3. Otherwise return `"run"`.

| userRights | tool | approved | OUTPUT |
| --- | --- | --- | --- |
| `["read"]` | right `read`, not dangerous | false | `"run"` |
| `["read"]` | right `delete`, dangerous | true | `"denied"` |
| `["delete"]` | right `delete`, dangerous | false | `"ask"` |
| `["delete"]` | right `delete`, dangerous | true | `"run"` |
