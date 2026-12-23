// Runs your function with one example from task8.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:8   Example 2: npm run try:basics:8 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { findBest } from "./task8";

const documents = [{ id: "cats", vector: [0, 1] }, { id: "refunds", vector: [1, 0] }, { id: "prices", vector: [4, 3] }];

await tryExample(1, {
  1: () => findBest([1, 0], documents, 2),
  2: () => findBest([0, 1], documents, 1),
  3: () => findBest([1, 0], documents, 10),
  4: () => findBest([4, 3], documents, 3),
  5: () => findBest([1, 0], documents, 0),
});
