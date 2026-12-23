// Runs your function with one example from task9.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:9   Example 2: npm run try:basics:9 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { splitText } from "./task9";

await tryExample(1, {
  1: () => splitText("a b c d e f", 3, 1),
  2: () => splitText("a b c d", 2, 0),
  3: () => splitText("a b c d e", 3, 1),
  4: () => splitText("a b", 5, 1),
  5: () => splitText("a b c d e f g", 4, 2),
});
