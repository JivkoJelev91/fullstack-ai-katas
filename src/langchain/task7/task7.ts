/**
 * LC-007: Wait for a Person
 * Specification: ./task7.md (in this folder)
 * Run the tests: npm run test:langchain:7
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Annotation, END, MemorySaver, START, StateGraph, interrupt } from "@langchain/langgraph";

export const State = Annotation.Root({ amount: Annotation<number>, result: Annotation<string> });

export function approve(state: typeof State.State): { result: string } {
  throw new Error("Not implemented: approve");
}

// Everything below is done. The graph needs a checkpointer, because it must remember where it stopped.
export const graph = new StateGraph(State)
  .addNode("approve", approve)
  .addEdge(START, "approve")
  .addEdge("approve", END)
  .compile({ checkpointer: new MemorySaver() });
