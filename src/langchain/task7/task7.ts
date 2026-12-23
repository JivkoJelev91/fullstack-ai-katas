/**
 * LC-007: Wait for a Person
 * Specification: ./task7.md (in this folder)
 * Run the tests: npm run test:langchain:7
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Annotation, END, MemorySaver, START, StateGraph, interrupt } from "@langchain/langgraph";

export const State = Annotation.Root({ amount: Annotation<number>, result: Annotation<string> });

// ============================================================================
// YOUR CODE: only inside this function.
// interrupt(question) stops the graph the first time; after the person answers, it returns the answer (a text).
// ============================================================================

export function approve(state: { amount: number }): { result: string } {
  throw new Error("Not implemented: approve");
}

// ============================================================================
// READY: don't change it. MemorySaver keeps where the graph stopped.
// ============================================================================

export const graph = new StateGraph(State)
  .addNode("approve", approve)
  .addEdge(START, "approve")
  .addEdge("approve", END)
  .compile({ checkpointer: new MemorySaver() });
