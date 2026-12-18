// Runs your function with the example from task19.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:19   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { retry } from "./task19";

const wait = async (seconds: number) => console.log(`wait(${seconds})`);
let failures = 2;
const call = async () => {
  if (failures-- > 0) throw new Error("busy");
  return "ok";
};

await tryIt(() => retry(call, 3, wait), "ok");
console.log("EXPECTED waits: wait(1), wait(2)");
