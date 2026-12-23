// Runs your function with one example from task6.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:agents:6   Example 2: npm run try:agents:6 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { toolMessage } from "./task6";

await tryExample(1, {
  1: () => toolMessage("call_7", "Order A1: shipped. Order B2: waiting. Order C3: lost.", 18),
  2: () => toolMessage("call_2", { temperature: 21 }, 100),
  3: () => toolMessage("call_3", "Hello", 5),
  4: () => toolMessage("call_4", "Hello!", 5),
  5: () => toolMessage("call_5", [1, 2, 3, 4, 5], 5),
  6: () => toolMessage("call_6", 12345, 3),
});
