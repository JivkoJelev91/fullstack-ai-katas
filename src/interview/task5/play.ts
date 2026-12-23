// HELPER of task5: ready, don't change it. Makes the calls of one example on a new cache.
import { AnswerCache } from "./task5";

export type Call = ["set", question: string, answer: string] | ["get", question: string];

/** Returns what every get returned, in order. */
export function play(limit: number, calls: Call[]): Array<string | undefined> {
  const cache = new AnswerCache(limit);
  const results: Array<string | undefined> = [];
  for (const call of calls) {
    if (call[0] === "set") cache.set(call[1], call[2]);
    else results.push(cache.get(call[1]));
  }
  return results;
}
