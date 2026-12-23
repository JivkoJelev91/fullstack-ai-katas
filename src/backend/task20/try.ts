// Runs your function with one example from task20.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:20   Example 2: npm run try:backend:20 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { continueRun, type Run, type Step } from "./task20";

// A step: execute() gives `result`. console.log of a step shows its name, like "email (risky) → sent".
const step = (name: string, result: string, risky = false): Step => {
  const execute = async () => result;
  Object.defineProperty(execute, "name", { value: `${name}${risky ? " (risky)" : ""} → "${result}"` });
  return { risky, execute };
};
const newRun = (): Run => ({ next: 0, results: [], status: "new" });
const example1 = [step("search", "found"), step("email", "sent", true), step("log", "logged")];

await tryExample(1, {
  1: () => continueRun(example1, newRun(), false),
  2: () => continueRun(example1, { next: 1, results: ["found"], status: "waiting" }, true),
  3: () => continueRun([step("email", "sent", true), step("pay", "paid", true)], newRun(), true),
  4: () => continueRun([step("search", "found"), step("email", "sent", true)], newRun(), true),
  5: () => continueRun([step("pay", "paid", true)], newRun(), false),
  6: () => continueRun([step("search", "found"), step("log", "logged")], newRun(), false),
});
