// Runs your function with one example from task7.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:7   Example 2: npm run try:basics:7 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { cosineSimilarity } from "./task7";

await tryExample(1, {
  1: () => cosineSimilarity([3, 4], [4, 3]),
  2: () => cosineSimilarity([1, 0], [5, 0]),
  3: () => cosineSimilarity([1, 0], [-1, 0]),
  4: () => cosineSimilarity([0, 0], [1, 2]),
  5: () => cosineSimilarity([0, 3, 4], [0, 0, 5]),
});
