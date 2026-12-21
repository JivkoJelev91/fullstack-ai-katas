// Runs your function with one example from task2.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ai:2   Example 2: npm run try:ai:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { withTimeout } from "./task2";

const after1ms = async (answer: () => string) => {
  await new Promise((resolve) => setTimeout(resolve, 1));
  return answer();
};

await tryExample(1, {
  1: () => withTimeout(after1ms(() => "Hi"), 50),
  2: () => withTimeout(new Promise<string>(() => {}), 50),
  3: () => withTimeout(after1ms(() => { throw new Error("Down"); }), 50),
});
