// Runs your function with the example from task26.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:26   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { runLimited } from "./task26";

const start = Date.now();
let running = 0;
const job = (index: number, ms: number, result: string) => async () => {
  running++;
  console.log(`(${Date.now() - start} ms: job ${index} starts, ${running} running)`);
  await new Promise((resolve) => setTimeout(resolve, ms));
  running--;
  console.log(`(${Date.now() - start} ms: job ${index} is done)`);
  return result;
};

await tryIt(() => runLimited([job(0, 30, "a"), job(1, 10, "b"), job(2, 10, "c"), job(3, 10, "d")], 2), ["a", "b", "c", "d"]);
