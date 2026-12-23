// HELPER of task4: ready, don't change it. Makes the calls of one example on one new graph.
import { buildGraph } from "./task4";

/** Returns the messages after every call, in order. */
export async function play(calls: Array<[threadId: string, messages: string[]]>): Promise<string[][]> {
  const graph = buildGraph();
  const results: string[][] = [];
  for (const [threadId, messages] of calls) {
    const state = await graph.invoke({ messages }, { configurable: { thread_id: threadId } });
    results.push(state.messages);
  }
  return results;
}
