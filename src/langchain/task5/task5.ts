/**
 * LC-005: Two Steps in a Graph
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:langchain:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";

export const State = Annotation.Root({ text: Annotation<string> });

export function buildGraph() {
  throw new Error("Not implemented: buildGraph");
}
