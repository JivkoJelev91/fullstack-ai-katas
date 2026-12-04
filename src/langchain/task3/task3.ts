/**
 * LC-003: Repeat Until It Is Good
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:langchain:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";

export const State = Annotation.Root({ number: Annotation<number> });

export function buildGraph() {
  throw new Error("Not implemented: buildGraph");
}
