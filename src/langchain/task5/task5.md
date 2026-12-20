# Two Steps in a Graph

**Task ID:** LC-005 · **File:** `src/langchain/task5/task5.ts` · **Tests:** `npm run test:langchain:5`

## REQUIREMENT

In LangGraph the work is nodes (steps) and edges (what comes next), sharing one state. Write `buildGraph()`: `new StateGraph(State)` (`State` is in the starter) with node `clean` (trims `text`) and node `shout` (upper case + `!`), edges `START` → `clean` → `shout` → `END`, then `.compile()`. A node gets the state and returns what changes.

## Example 1

```text
INPUT:  { text: "  hello " }
OUTPUT: { text: "HELLO!" }
```
