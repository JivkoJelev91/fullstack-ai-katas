// HELPERS of task6: ready, don't change them. The jobs of the examples.
import { runAll } from "./task6";

/** Each job waits `ms`, then returns its name and which jobs were running just after it started. */
export function makeJobs(list: Array<[name: string, ms: number]>): Array<() => Promise<string>> {
  const running: string[] = [];
  return list.map(([name, ms]) => {
    const job = async () => {
      running.push(name);
      const result = `${name} (running: ${running.join(", ")})`;
      await new Promise((resolve) => setTimeout(resolve, ms));
      running.splice(running.indexOf(name), 1);
      return result;
    };
    Object.defineProperty(job, "name", { value: `job ${name}, takes ${ms} ms` });
    return job;
  });
}

/** One example: calls your runAll with these jobs. */
export async function runJobs(list: Array<[name: string, ms: number]>, limit: number): Promise<string[]> {
  return runAll(makeJobs(list), limit);
}
