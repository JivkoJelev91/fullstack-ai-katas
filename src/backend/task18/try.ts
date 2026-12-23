// Runs your function with one example from task18.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:18   Example 2: npm run try:backend:18 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { citedSources } from "./task18";

const sources = ["cats.md", "dogs.md"];

await tryExample(1, {
  1: () => citedSources("Dogs walk [2]. Cats sleep [1]. Dogs bark [2].", sources),
  2: () => citedSources("Maybe [2] or [7].", sources),
  3: () => citedSources("No idea.", sources),
  4: () => citedSources("Both [1][2].", sources),
  5: () => citedSources("There is no [0].", sources),
});
