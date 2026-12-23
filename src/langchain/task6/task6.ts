/**
 * LC-006: Choose the Path
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:langchain:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";

export const State = Annotation.Root({ amount: Annotation<number>, result: Annotation<string> });

// ============================================================================
// YOUR CODE: only inside this function.
// state.amount: how much money to pay back, in euros.
// ============================================================================

export function choosePath(state: { amount: number }): "pay" | "askHuman" {
  throw new Error("Not implemented: choosePath");
}

// ============================================================================
// READY: the graph that uses your function. Don't change it.
// ============================================================================

export const graph = new StateGraph(State)
  .addNode("pay", () => ({ result: "paid" }))
  .addNode("askHuman", () => ({ result: "waiting for a person" }))
  .addConditionalEdges(START, choosePath, ["pay", "askHuman"])
  .addEdge("pay", END)
  .addEdge("askHuman", END)
  .compile();
