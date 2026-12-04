# Two Steps in a Graph

**Task ID:** LC-005 · **Level:** 1 · **File:** `src/langchain/task5/task5.ts` · **Tests:** `npm run test:langchain:5`

In LangGraph, the work is a graph: steps (**nodes**) and the paths between them (**edges**). All steps share one **state**.

## Explanation

| What | What it does |
| --- | --- |
| `new StateGraph(State)` | an empty graph |
| `.addNode(name, function)` | a step. The function gets the state and returns what changes |
| `.addEdge(from, to)` | what comes next. The graph begins at `START` and finishes at `END` |
| `.compile()` | the graph is ready |

## buildGraph()

**REQUIREMENT:** Return a graph with two nodes. First `clean` removes the spaces around `text`, then `shout` makes it big letters and adds `!`. `State` is in the starter.

**INPUT:** `{ text: "  hello " }`

**OUTPUT:** `{ text: "HELLO!" }`
