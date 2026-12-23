// Runs your function with one example from task1.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ft:1   Example 2: npm run try:ft:1 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { recommend } from "./task1";

await tryExample(1, {
  1: () => recommend({ factsChange: true, ownStyle: true, examples: 500 }),
  2: () => recommend({ factsChange: true, ownStyle: false, examples: 40 }),
  3: () => recommend({ factsChange: false, ownStyle: true, examples: 800 }),
  4: () => recommend({ factsChange: false, ownStyle: true, examples: 499 }),
  5: () => recommend({ factsChange: false, ownStyle: false, examples: 5000 }),
  6: () => recommend({ factsChange: true, ownStyle: true, examples: 120 }),
});
