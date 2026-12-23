/**
 * LC-003: Repeat Until It Is Good
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:langchain:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";

/** The state of the graph: { number: number }. */
export const State = Annotation.Root({ number: Annotation<number> });

// ============================================================================
// YOUR CODE: only inside this function.
// new StateGraph(State)                      a graph without steps
//   .addNode("name", (state) => ({ ... }))   adds a step: it gets the state and returns the fields that change
//   .addEdge("from", "to")                   what comes next; START and END are the start and the end of the graph
//   .addConditionalEdges("from", (state) => next, [all possible next])
//                                            next is the name of a node, or END
//   .compile()                               makes the graph ready to run
// ============================================================================

export function buildGraph(): any {
  throw new Error("Not implemented: buildGraph");
}
