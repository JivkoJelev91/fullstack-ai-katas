/**
 * LC-008: A State That Adds Up
 * Specification: ./task8.md (in this folder)
 * Run the tests: npm run test:langchain:8
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";

// ============================================================================
// YOUR CODE: only the field `log`. Now every new log replaces the old one.
// Annotation<T>({ reducer, default }) makes a field with a reducer:
//   reducer: (old, update) => ...   returns the new value of the field; update is what the node returned
//   default: () => ...              returns the value at the start
// ============================================================================

export const State = Annotation.Root({
  question: Annotation<string>,
  log: Annotation<string[]>(),
});

// ============================================================================
// READY: don't change anything below.
// ============================================================================

export function check(state: typeof State.State) {
  return { log: [`checked: ${state.question}`] };
}

export function answer(state: typeof State.State) {
  return { log: [`answered: ${state.question}`] };
}

export const graph = new StateGraph(State)
  .addNode("check", check)
  .addNode("answer", answer)
  .addEdge(START, "check")
  .addEdge("check", "answer")
  .addEdge("answer", END)
  .compile();
