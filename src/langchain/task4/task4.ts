/**
 * LC-004: Remember Every Conversation
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:langchain:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Annotation, END, MemorySaver, START, StateGraph } from "@langchain/langgraph";

/** The state: { messages: string[] }. What a node returns is added after the old messages. */
export const State = Annotation.Root({
  messages: Annotation<string[]>({ reducer: (old, update) => [...old, ...update], default: () => [] }),
});

// ============================================================================
// YOUR CODE: only inside this function.
// new StateGraph(State)                      a graph without steps
//   .addNode("name", (state) => ({ ... }))   adds a step: it gets the state and returns the fields that change
//   .addEdge("from", "to")                   what comes next; START and END are the start and the end of the graph
//   .compile({ checkpointer })               makes the graph ready, and it saves every conversation
// new MemorySaver() is a checkpointer that keeps the conversations in memory.
// ============================================================================

export function buildGraph(): any {
  throw new Error("Not implemented: buildGraph");
}
