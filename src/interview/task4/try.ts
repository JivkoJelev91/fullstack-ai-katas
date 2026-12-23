// Runs your function with one example from task4.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:interview:4   Example 2: npm run try:interview:4 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { busyHours } from "./task4";

await tryExample(1, {
  1: () => busyHours([[14, 15], [10, 12], [9, 11]]),
  2: () => busyHours([[9, 10], [10, 11]]),
  3: () => busyHours([[9, 17], [10, 11]]),
  4: () => busyHours([[13, 15], [16, 18], [8, 9], [14, 16]]),
});
