// HELPER of task7: ready, don't change it. Runs the graph once, with a person who answers.
import { Command } from "@langchain/langgraph";
import { graph } from "./task7";

let runs = 0;

/** Starts the graph, checks the question it stopped with, continues it with the person's answer, and returns what approve returned. */
export async function runWithPerson(amount: number, answer: string) {
  // Every run is a new conversation, so it doesn't remember the one before.
  const thread = { configurable: { thread_id: `run ${++runs}` } };
  await graph.invoke({ amount }, thread);
  const stopped = await graph.getState(thread);
  const question: unknown = stopped.tasks[0]?.interrupts[0]?.value;
  const expected = `Pay ${amount}?`;
  if (question !== expected) throw new Error(`the person waits for the question "${expected}", but got ${JSON.stringify(question)}`);
  const state = await graph.invoke(new Command({ resume: answer }), thread);
  return { result: state.result };
}
