/**
 * LC-009: Two Steps at Once
 * Specification: ./task9.md (in this folder)
 * Run the tests: npm run test:langchain:9
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Annotation, END, START, StateGraph, type LangGraphRunnableConfig } from "@langchain/langgraph";

export const State = Annotation.Root({
  city: Annotation<string>,
  weather: Annotation<string>,
  weatherStep: Annotation<number>,
  news: Annotation<string>,
  newsStep: Annotation<number>,
  summary: Annotation<string>,
  summaryStep: Annotation<number>,
});

// ============================================================================
// HELPERS: ready, don't change them. Your code goes only in buildGraph.
// ============================================================================

/** Which step of the graph runs now, counted from 1. LangGraph gives it to every node. */
const step = (config: LangGraphRunnableConfig) => Number(config.metadata?.langgraph_step);

export function weather(state: typeof State.State, config: LangGraphRunnableConfig) {
  return { weather: `Sunny in ${state.city}`, weatherStep: step(config) };
}

export function news(state: typeof State.State, config: LangGraphRunnableConfig) {
  return { news: `Concert in ${state.city}`, newsStep: step(config) };
}

export function summary(state: typeof State.State, config: LangGraphRunnableConfig) {
  return { summary: `${state.weather}. ${state.news}.`, summaryStep: step(config) };
}

// ============================================================================
// YOUR CODE: only inside this function.
// new StateGraph(State)                      a graph without steps
//   .addNode("name", someFunction)           adds a step that runs this function
//   .addEdge("from", "to")                   what comes next; START and END are the start and the end of the graph
//   .compile()                               makes the graph ready to run
// ============================================================================

export function buildGraph(): any {
  throw new Error("Not implemented: buildGraph");
}
