// Runs your function with one example from task26.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:26   Example 2: npm run try:basics:26 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { runLimited } from "./task26";

// The jobs of the examples: each waits `ms`, then returns its name and how many jobs were running when it started.
function makeJobs(list: Array<[name: string, ms: number]>) {
  let running = 0;
  return list.map(([name, ms]) => {
    const job = async () => {
      running++;
      const result = `${name} (${running} running)`;
      await new Promise((resolve) => setTimeout(resolve, ms));
      running--;
      return result;
    };
    Object.defineProperty(job, "name", { value: `job ${name}, takes ${ms} ms` });
    return job;
  });
}
async function fail(): Promise<string> {
  throw new Error("429 Too Many Requests");
}
Object.defineProperty(fail, "name", { value: 'job fail, throws Error("429 Too Many Requests")' });

await tryExample(1, {
  1: () => runLimited(makeJobs([["a", 100], ["b", 20], ["c", 20], ["d", 20]]), 2),
  2: () => runLimited(makeJobs([["x", 60], ["y", 40], ["z", 20]]), 3),
  3: () => runLimited(makeJobs([["p", 10], ["q", 10], ["r", 10]]), 1),
  4: () => runLimited([], 2),
  5: () => runLimited([...makeJobs([["ok", 10]]), fail], 2),
});
