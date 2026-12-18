/**
 * LC-009: Two Steps at Once
 * Specification: ./task9.md (in this folder)
 * Run the tests: npm run test:langchain:9
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";

export const State = Annotation.Root({
  city: Annotation<string>,
  weather: Annotation<string>,
  news: Annotation<string>,
  summary: Annotation<string>,
});

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** How many times summary ran (the tests read it). */
export const runs = { summary: 0 };

// The nodes are done.
export async function weather(state: typeof State.State) {
  await wait(50);
  return { weather: `Sunny in ${state.city}` };
}

export async function news(state: typeof State.State) {
  await wait(50);
  return { news: `Concert in ${state.city}` };
}

export function summary(state: typeof State.State) {
  runs.summary++;
  return { summary: `${state.weather}. ${state.news}.` };
}

// new StateGraph(State).addNode(...).addEdge(from, to)...compile()
export function buildGraph() {
  throw new Error("Not implemented: buildGraph");
}
